import type { Answer } from '../data/types';

/**
 * Safe parser for student answers (no eval). Everything is evaluated as a complex number.
 * Angles in cis / sin / cos / tan are degrees, unless the argument contains pi.
 */
export interface C { re: number; im: number }
type Node =
  | { t: 'num'; v: number; s: string }
  | { t: 'const'; n: 'e' | 'pi' | 'i' }
  | { t: 'neg'; a: Node }
  | { t: 'bin'; op: '+' | '-' | '*' | '/' | '^'; a: Node; b: Node; implicit?: boolean }
  | { t: 'post'; op: '%' | '°'; a: Node }
  | { t: 'fn'; n: Fn; a: Node; base?: Node };
type Fn = 'sqrt' | 'ln' | 'log' | 'cis' | 'sin' | 'cos' | 'tan' | 'abs';

export type Parsed =
  | { ok: true; value: C; latex: string; percent: boolean }
  | { ok: false; error: string };

class ParseError extends Error {}
const fail = (m: string): never => { throw new ParseError(m); };

const FN: Record<string, Fn> = { sqrt: 'sqrt', '√': 'sqrt', ln: 'ln', log: 'log', cis: 'cis', sin: 'sin', cos: 'cos', tan: 'tan', tg: 'tan', abs: 'abs' };
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
type Tok = { k: 'num' | 'id' | 'op'; s: string };

function normalize(raw: string): string {
  let s = raw.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim();
  s = s.replace(/\$/g, '').replace(/[−–—‒־]/g, '-').replace(/[×·∙⋅]/g, '*').replace(/÷/g, '/').replace(/[º˚]/g, '°');
  s = s.replace(/½/g, '(1/2)').replace(/¼/g, '(1/4)').replace(/¾/g, '(3/4)').replace(/⅓/g, '(1/3)').replace(/⅔/g, '(2/3)');
  s = s.replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^(' + [...m].map((c) => (c === '⁻' ? '-' : SUP.indexOf(c))).join('') + ')');
  s = s.replace(/\\(?:text|mathrm|operatorname)\s*\{\s*(\w+)\s*\}/g, ' $1 ');
  s = s.replace(/\^\{?\s*\\circ\s*\}?/g, '°').replace(/\\(?:cdot|times)/g, '*').replace(/\\(?:left|right|,|;|!)/g, '').replace(/\\/g, '');
  s = s.replace(/[{[]/g, '(').replace(/[}\]]/g, ')').replace(/\*\*/g, '^');
  // "z = 3+2i", "a_5 = 48", "|z| = 5": keep the right-hand side
  const eq = s.match(/^\s*(?:\|?\s*[a-z]+(?:_?\(?\d*\)?)?\s*\|?)\s*=(.*)$/i);
  if (eq) s = eq[1];
  s = s.replace(/(^|[^\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?![\d,])/g, (_, p, n) => p + n.replace(/,/g, ''));
  s = s.replace(/(\d),(\d)/g, '$1.$2');
  return s.trim();
}

function tokenize(s: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const num = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/);
    if (num) { out.push({ k: 'num', s: num[0] }); i += num[0].length; continue; }
    const rest = s.slice(i).toLowerCase();
    const id = ['sqrt', 'frac', 'log', 'ln', 'cis', 'sin', 'cos', 'tan', 'tg', 'abs', 'pi', '√', 'π', 'e', 'i'].find((w) => rest.startsWith(w));
    if (id) { out.push({ k: 'id', s: id === 'π' ? 'pi' : id }); i += id.length; continue; }
    if ('+-*/^()%°|_'.includes(c)) { out.push({ k: 'op', s: c }); i++; continue; }
    if (/[\u0590-\u05ff]/.test(c)) fail('כתבו רק מספר או ביטוי, בלי מילים.');
    if (c === '=') fail('כתבו רק את הערך, בלי סימן שוויון.');
    if (c === ',' || c === ';') fail('כתבו תשובה אחת בלבד.');
    if (/[a-z]/i.test(c)) fail(`האות ${c} לא מוכרת כאן. אפשר להשתמש ב־i, e, pi, sqrt, ln, cis.`);
    fail(`התו ${c} לא מוכר.`);
  }
  return out;
}

function parseTokens(toks: Tok[]): Node {
  let p = 0, depth = 0;
  const peek = () => toks[p];
  const isOp = (s: string) => peek()?.k === 'op' && peek().s === s;
  const eat = (s: string, m: string) => { if (!isOp(s)) fail(m); p++; };
  const bars: boolean[] = [];

  function expr(): Node {
    if (++depth > 60) fail('הביטוי מורכב מדי.');
    let a = term();
    while (isOp('+') || isOp('-')) { const op = toks[p++].s as '+' | '-'; a = { t: 'bin', op, a, b: term() }; }
    depth--;
    return a;
  }
  function startsFactor() {
    const t = peek();
    if (!t) return false;
    return t.k !== 'op' || t.s === '(' || (t.s === '|' && !bars.length);
  }
  function term(): Node {
    let a = unary();
    for (;;) {
      if (isOp('*') || isOp('/')) { const op = toks[p++].s as '*' | '/'; a = { t: 'bin', op, a, b: unary() }; }
      else if (startsFactor()) {
        if (peek().k === 'num' && toks[p - 1].k === 'num') fail('חסר סימן פעולה בין שני מספרים.');
        a = { t: 'bin', op: '*', a, b: power(), implicit: true };
      } else return a;
    }
  }
  function unary(): Node {
    if (++depth > 60) fail('הביטוי מורכב מדי.');
    let r: Node;
    if (isOp('-')) { p++; r = { t: 'neg', a: unary() }; }
    else if (isOp('+')) { p++; r = unary(); }
    else r = power();
    depth--;
    return r;
  }
  function power(): Node {
    const a = postfix(primary());
    if (isOp('^')) { p++; return { t: 'bin', op: '^', a, b: unary() }; }
    return a;
  }
  function postfix(a: Node): Node {
    while (isOp('%') || isOp('°')) a = { t: 'post', op: toks[p++].s as '%' | '°', a };
    return a;
  }
  function group(): Node { eat('(', 'חסר סוגר פותח.'); bars.push(false); const e = expr(); bars.pop(); eat(')', 'חסר סוגר סוגר ")".'); return e; }
  function primary(): Node {
    const t = peek();
    if (!t) return fail('הביטוי נקטע באמצע.');
    if (t.k === 'num') { p++; return { t: 'num', v: parseFloat(t.s), s: t.s }; }
    if (t.k === 'op') {
      if (t.s === '(') return group();
      if (t.s === '|') { p++; bars.push(true); const e = expr(); bars.pop(); eat('|', 'חסר סימן | סוגר.'); return { t: 'fn', n: 'abs', a: e }; }
      return fail(`לא ציפינו כאן לסימן ${t.s}`);
    }
    p++;
    if (t.s === 'e' || t.s === 'pi' || t.s === 'i') return { t: 'const', n: t.s };
    if (t.s === 'frac') return { t: 'bin', op: '/', a: group(), b: group() };
    const n = FN[t.s];
    let base: Node | undefined;
    if (n === 'log' && isOp('_')) { p++; base = isOp('(') ? group() : primary(); }
    if (isOp('(')) return { t: 'fn', n, a: postfix(group()), base };
    if (!peek()) return fail(`חסר מספר אחרי ${t.s}.`);
    if (isOp('-')) { p++; return { t: 'fn', n, a: { t: 'neg', a: postfix(primary()) }, base }; }
    return { t: 'fn', n, a: postfix(primary()), base };
  }

  if (!toks.length) fail('עדיין לא נכתבה תשובה.');
  const e = expr();
  if (p < toks.length) fail(isOp(')') ? 'יש סוגר ")" מיותר.' : `לא ציפינו כאן לסימן ${toks[p].s}`);
  return e;
}

// complex arithmetic
const c = (re: number, im = 0): C => ({ re, im });
const mul = (a: C, b: C) => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a: C, b: C): C => {
  const d = b.re * b.re + b.im * b.im;
  if (d === 0) fail('אי אפשר לחלק באפס.');
  return c((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
const abs = (a: C) => Math.hypot(a.re, a.im);
const EPS = 1e-12;
const real = (a: C, what: string) => { if (Math.abs(a.im) > EPS * Math.max(1, abs(a))) fail(`${what} כאן מוגדר רק למספר ממשי.`); return a.re; };

function pow(a: C, b: C): C {
  if (abs(a) === 0) { const k = real(b, 'מעריך'); if (k === 0) return c(1); if (k < 0) fail('אי אפשר לחלק באפס.'); return c(0); }
  if (b.im === 0 && Number.isInteger(b.re) && Math.abs(b.re) <= 64) {
    let r = c(1);
    for (let k = 0; k < Math.abs(b.re); k++) r = mul(r, a);
    return b.re < 0 ? div(c(1), r) : r;
  }
  if (a.im === 0 && a.re > 0 && b.im === 0) return c(Math.pow(a.re, b.re));
  const lr = Math.log(abs(a)), th = Math.atan2(a.im, a.re);
  const m = Math.exp(b.re * lr - b.im * th), g = b.im * lr + b.re * th;
  return c(m * Math.cos(g), m * Math.sin(g));
}
const hasPi = (n: Node): boolean => n.t === 'const' ? n.n === 'pi' : n.t === 'bin' ? hasPi(n.a) || hasPi(n.b) : n.t === 'num' ? false : hasPi(n.a);
const hasDeg = (n: Node): boolean => n.t === 'post' ? n.op === '°' || hasDeg(n.a) : n.t === 'bin' ? hasDeg(n.a) || hasDeg(n.b) : n.t === 'num' || n.t === 'const' ? false : hasDeg(n.a);

function ev(n: Node): C {
  switch (n.t) {
    case 'num': return c(n.v);
    case 'const': return n.n === 'i' ? c(0, 1) : c(n.n === 'e' ? Math.E : Math.PI);
    case 'neg': { const a = ev(n.a); return c(0 - a.re, 0 - a.im); }
    case 'post': { const a = ev(n.a); return n.op === '%' ? c(a.re / 100, a.im / 100) : a; }
    case 'bin': {
      const a = ev(n.a), b = ev(n.b);
      if (n.op === '+') return c(a.re + b.re, a.im + b.im);
      if (n.op === '-') return c(a.re - b.re, a.im - b.im);
      return n.op === '*' ? mul(a, b) : n.op === '/' ? div(a, b) : pow(a, b);
    }
    case 'fn': {
      const a = ev(n.a);
      if (n.n === 'abs') return c(abs(a));
      if (n.n === 'sqrt') return a.im === 0 ? (a.re >= 0 ? c(Math.sqrt(a.re)) : c(0, Math.sqrt(-a.re))) : pow(a, c(0.5));
      if (n.n === 'ln' || n.n === 'log') {
        const x = real(a, 'לוגריתם');
        if (x <= 0) fail('לוגריתם מוגדר רק למספר חיובי.');
        if (n.n === 'ln') return c(Math.log(x));
        const b = n.base ? real(ev(n.base), 'בסיס') : 10;
        if (b <= 0 || b === 1) fail('בסיס הלוגריתם לא חוקי.');
        return c(Math.log(x) / Math.log(b));
      }
      const x = real(a, 'זווית');
      const deg = hasPi(n.a) && !hasDeg(n.a) ? (x * 180) / Math.PI : x;
      const [cs, sn] = cosSin(deg);
      if (n.n === 'cis') return c(cs, sn);
      if (n.n === 'cos') return c(cs);
      if (n.n === 'sin') return c(sn);
      if (cs === 0) fail('הטנגנס לא מוגדר בזווית הזאת.');
      return c(sn / cs);
    }
  }
}
function cosSin(deg: number): [number, number] {
  const d = ((deg % 360) + 360) % 360;
  if (d % 90 === 0) return ([[1, 0], [0, 1], [-1, 0], [0, -1]] as [number, number][])[d / 90];
  return [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)];
}

// LaTeX preview
const prec = (n: Node): number => n.t === 'bin' ? ({ '+': 1, '-': 1, '*': 2, '/': 4, '^': 3 })[n.op] : n.t === 'neg' ? 1 : 5;
const wrap = (n: Node, min: number) => (prec(n) < min ? `\\left(${tex(n)}\\right)` : tex(n));
const leadsWithDigit = (n: Node): boolean => n.t === 'num' || (n.t === 'bin' && (n.op === '/' || leadsWithDigit(n.a))) || (n.t === 'post' && leadsWithDigit(n.a));
function tex(n: Node): string {
  switch (n.t) {
    case 'num': return n.s;
    case 'const': return n.n === 'pi' ? '\\pi' : n.n;
    case 'neg': return `-${wrap(n.a, 2)}`;
    case 'post': return wrap(n.a, 5) + (n.op === '%' ? '\\%' : '^\\circ');
    case 'bin':
      if (n.op === '/') return `\\frac{${tex(n.a)}}{${tex(n.b)}}`;
      if (n.op === '^') return `${n.a.t === 'bin' || n.a.t === 'neg' || n.a.t === 'fn' ? `\\left(${tex(n.a)}\\right)` : tex(n.a)}^{${tex(n.b)}}`;
      if (n.op === '*') return `${wrap(n.a, 2)}${leadsWithDigit(n.b) ? ' \\cdot ' : ' '}${wrap(n.b, 2)}`;
      return `${tex(n.a)} ${n.op} ${n.op === '-' ? wrap(n.b, 2) : n.b.t === 'neg' ? `\\left(${tex(n.b)}\\right)` : tex(n.b)}`;
    case 'fn': {
      if (n.n === 'sqrt') return `\\sqrt{${tex(n.a)}}`;
      if (n.n === 'abs') return `\\left|${tex(n.a)}\\right|`;
      if (n.n === 'cis') { const a = tex(n.a) + (hasPi(n.a) || hasDeg(n.a) ? '' : '^\\circ'); return `\\text{cis}\\,${prec(n.a) >= 4 ? a : `(${tex(n.a)})${hasPi(n.a) || hasDeg(n.a) ? '' : '^\\circ'}`}`; }
      const name = n.n === 'log' && n.base ? `\\log_{${tex(n.base)}}` : `\\${n.n}`;
      return `${name}\\left(${tex(n.a)}\\right)`;
    }
  }
}

export function parseAnswer(raw: string): Parsed {
  try {
    if (raw.length > 200) fail('התשובה ארוכה מדי.');
    const ast = parseTokens(tokenize(normalize(raw)));
    const value = ev(ast);
    if (!Number.isFinite(value.re) || !Number.isFinite(value.im)) fail('הערך גדול מדי או לא מוגדר.');
    return { ok: true, value, latex: tex(ast), percent: ast.t === 'post' && ast.op === '%' };
  } catch (e) {
    if (e instanceof ParseError) return { ok: false, error: e.message };
    throw e;
  }
}

const fmt = (x: number) => {
  const r = Math.abs(x) >= 1e6 || (x !== 0 && Math.abs(x) < 1e-3) ? Number(x.toPrecision(4)) : Math.round(x * 1000) / 1000;
  const s = String(r === 0 ? 0 : r);
  return s.includes('e') ? s.replace(/e\+?(-?\d+)/, ' \\cdot 10^{$1}') : s;
};
const isClean = (x: number) => Math.abs(x - Math.round(x * 1000) / 1000) < 1e-9;
export function formatComplex(z: C): string {
  const tiny = 1e-9 * Math.max(1, abs(z));
  const re = Math.abs(z.re) < tiny ? 0 : z.re, im = Math.abs(z.im) < tiny ? 0 : z.im;
  if (im === 0) return fmt(re);
  const m = fmt(Math.abs(im)), i = (m === '1' ? '' : m) + 'i';
  return re === 0 ? (im < 0 ? '-' : '') + i : `${fmt(re)} ${im < 0 ? '-' : '+'} ${i}`;
}
/** LaTeX of what we understood, followed by a decimal / algebraic value when it adds information. */
export function preview(p: Extract<Parsed, { ok: true }>): string {
  const v = formatComplex(p.value);
  if (v.replace(/\s/g, '') === p.latex.replace(/\s/g, '')) return p.latex;
  return `${p.latex} ${isClean(p.value.re) && isClean(p.value.im) ? '=' : '\\approx'} ${v}`;
}

export type Status = 'correct' | 'near' | 'wrong' | 'unparseable';
export interface Check { status: Status; message: string }

function defaultTol(parts: number[], size: number) {
  return parts.every((x) => Number.isInteger(x)) ? 1e-6 * Math.max(1, size) : Math.max(1e-9, Math.min(0.006, 0.01 * size));
}
const ok: Check = { status: 'correct', message: 'נכון!' };
const near = (message: string): Check => ({ status: 'near', message });
const wrong: Check = { status: 'wrong', message: 'עדיין לא. בדקו את הדרך, או פתחו רמז.' };

export function checkAnswer(raw: string, answer: Extract<Answer, { kind: 'number' | 'complex' }>): Check {
  const p = parseAnswer(raw);
  if (!p.ok) return { status: 'unparseable', message: p.error };
  return answer.kind === 'number' ? checkNumber(p, answer.value, answer.tol) : checkComplex(p, { re: answer.re, im: answer.im }, answer.tol);
}

function checkNumber(p: Extract<Parsed, { ok: true }>, want: number, tolerance?: number): Check {
  const tol = tolerance ?? defaultTol([want], Math.abs(want));
  if (Math.abs(p.value.im) > 1e-9) return near('התשובה כאן היא מספר ממשי, ואתם כתבתם מספר עם חלק מדומה.');
  const x = p.value.re, eq = (v: number, t = tol) => Math.abs(v - want) <= t + 1e-12;
  if (eq(x) || (p.percent && eq(x * 100))) return ok;
  if (want !== 0 && eq(-x)) return near('הגודל נכון, אבל הסימן הפוך.');
  if (want !== 0 && Math.abs(want) !== 1 && x !== 0 && Math.abs(1 / x - want) <= tol) return near('קיבלתם את המספר ההופכי. בדקו מה מחלקים במה.');
  if (want !== 0 && (eq(x * 100) || Math.abs(x / 100 - want) <= tol / 100 + 1e-12)) return near('יש הבדל של פי 100. בדקו אם התשובה באחוזים או כשבר עשרוני.');
  if (want !== 0 && Math.abs(x - want) <= 0.02 * Math.abs(want)) return near('קרוב מאוד. אולי עיגלתם באמצע הדרך: כתבו ערך מדויק, למשל שבר או שורש.');
  return wrong;
}

function checkComplex(p: Extract<Parsed, { ok: true }>, w: C, tolerance?: number): Check {
  const z = p.value, size = abs(w);
  const tol = tolerance ?? defaultTol([w.re, w.im], size);
  const eq = (re: number, im: number) => Math.hypot(re - w.re, im - w.im) <= tol + 1e-12;
  if (eq(z.re, z.im)) return ok;
  if (size === 0) return wrong;
  if (Math.abs(w.im) > tol && eq(z.re, -z.im)) return near(Math.abs(w.re) <= tol ? 'הסימן הפוך.' : 'קיבלתם את הצמוד של התשובה. בדקו את הסימן של החלק המדומה.');
  if (eq(-z.re, -z.im)) return near('קיבלתם את הנגדי של התשובה. בדקו סימנים, או רביע (הבדל של 180°).');
  if (eq(-z.re, z.im)) return near('החלק המדומה נכון, אבל הסימן של החלק הממשי הפוך.');
  if (eq(z.im, z.re)) return near('החלק הממשי והחלק המדומה התחלפו.');
  const m = abs(z);
  if (m === 0) return wrong;
  const mtol = Math.max(tol, 1e-6 * size);
  if (Math.abs(m - size) <= mtol) return near('המודול נכון, אבל הארגומנט לא. בדקו באיזה רביע המספר, ושהזווית במעלות.');
  if (Math.hypot((z.re / m) * size - w.re, (z.im / m) * size - w.im) <= mtol) return near('הארגומנט נכון, אבל המודול לא.');
  if (Math.abs(z.re - w.re) <= tol) return near('החלק הממשי נכון, החלק המדומה לא.');
  if (Math.abs(z.im - w.im) <= tol) return near('החלק המדומה נכון, החלק הממשי לא.');
  if (Math.hypot(z.re - w.re, z.im - w.im) <= 0.02 * size) return near('קרוב מאוד. אולי עיגלתם באמצע הדרך: כתבו ערך מדויק.');
  return wrong;
}
