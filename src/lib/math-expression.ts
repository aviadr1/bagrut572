/** Shared syntax for numeric answers and authored formulas. Only the latter allow variables. */
export type Node =
  | { t: 'symbol'; name: string }
  | { t: 'num'; v: number; s: string }
  | { t: 'const'; n: 'e' | 'pi' | 'i' }
  | { t: 'neg'; a: Node }
  | { t: 'bin'; op: '+' | '-' | '*' | '/' | '^'; a: Node; b: Node; implicit?: boolean }
  | { t: 'post'; op: '%' | '°'; a: Node }
  | { t: 'fn'; n: Fn; a: Node; base?: Node };
type Fn = 'sqrt' | 'ln' | 'log' | 'cis' | 'sin' | 'cos' | 'tan' | 'abs';

export class ParseError extends Error {}
export const fail = (m: string): never => { throw new ParseError(m); };

const FN: Record<string, Fn> = { sqrt: 'sqrt', '√': 'sqrt', ln: 'ln', log: 'log', cis: 'cis', sin: 'sin', cos: 'cos', tan: 'tan', tg: 'tan', abs: 'abs' };
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
type Tok = { k: 'num' | 'symbol' | 'id' | 'op'; s: string };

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

function tokenize(s: string, names?: ReadonlySet<string>): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const num = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/);
    if (num) { out.push({ k: 'num', s: num[0] }); i += num[0].length; continue; }
    // Exact, case-sensitive control ids. Only formula authors can introduce names.
    if (names) {
      const word = s.startsWith('log_', i) ? 'log' : s.slice(i).match(/^[A-Za-z][A-Za-z0-9_]*/)?.[0];
      if (word) {
        if (names.has(word)) out.push({ k: 'symbol', s: word });
        else if (word === 'pi' || word === 'e' || word === 'exp' || Object.hasOwn(FN, word)) out.push({ k: 'id', s: word });
        else fail('משתנה או פונקציה לא מוכרים: ' + word);
        i += word.length;
        continue;
      }
    }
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
    if (t.k === 'symbol') { p++; return { t: 'symbol', name: t.s }; }
    if (t.k === 'num') { p++; return { t: 'num', v: parseFloat(t.s), s: t.s }; }
    if (t.k === 'op') {
      if (t.s === '(') return group();
      if (t.s === '|') { p++; bars.push(true); const e = expr(); bars.pop(); eat('|', 'חסר סימן | סוגר.'); return { t: 'fn', n: 'abs', a: e }; }
      return fail(`לא ציפינו כאן לסימן ${t.s}`);
    }
    p++;
    if (t.s === 'e' || t.s === 'pi' || t.s === 'i') return { t: 'const', n: t.s };
    if (t.s === 'exp') return { t: 'bin', op: '^', a: { t: 'const', n: 'e' }, b: group() };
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

export const hasPi = (n: Node): boolean => n.t === 'const' ? n.n === 'pi' : n.t === 'bin' ? hasPi(n.a) || hasPi(n.b) : n.t === 'num' || n.t === 'symbol' ? false : hasPi(n.a);
export const hasDeg = (n: Node): boolean => n.t === 'post' ? n.op === '°' || hasDeg(n.a) : n.t === 'bin' ? hasDeg(n.a) || hasDeg(n.b) : n.t === 'num' || n.t === 'symbol' || n.t === 'const' ? false : hasDeg(n.a);

// LaTeX preview
const prec = (n: Node): number => n.t === 'bin' ? ({ '+': 1, '-': 1, '*': 2, '/': 4, '^': 3 })[n.op] : n.t === 'neg' ? 1 : 5;
const wrap = (n: Node, min: number) => (prec(n) < min ? `\\left(${tex(n)}\\right)` : tex(n));
const leadsWithDigit = (n: Node): boolean => n.t === 'num' || (n.t === 'bin' && (n.op === '/' || leadsWithDigit(n.a))) || (n.t === 'post' && leadsWithDigit(n.a));
export function tex(n: Node): string {
  switch (n.t) {
    case 'symbol': return n.name.length === 1 ? n.name : '\\mathrm{' + n.name.replaceAll('_', '\\_') + '}';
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

export function answerTree(raw: string): Node {
  return parseTokens(tokenize(normalize(raw)));
}

export function formulaTree(source: string, names: ReadonlySet<string>): Node {
  if (source.length > 256) fail('הביטוי ארוך מדי.');
  return parseTokens(tokenize(source.replaceAll('−', '-').replaceAll('**', '^'), names));
}
