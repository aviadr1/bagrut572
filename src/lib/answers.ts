import { answerTree, fail, hasPi, hasDeg, ParseError, tex, type Node } from './math-expression';
import type { Answer } from '../data/types';

/**
 * Safe parser for student answers (no eval). Everything is evaluated as a complex number.
 * Angles in cis / sin / cos / tan are degrees, unless the argument contains pi.
 */
export interface C { re: number; im: number }
export type Parsed =
  | { ok: true; value: C; latex: string; percent: boolean }
  | { ok: false; error: string };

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
function ev(n: Node): C {
  switch (n.t) {
    case 'symbol': return fail('נדרש ערך מספרי.');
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

export function parseAnswer(raw: string): Parsed {
  try {
    if (raw.length > 200) fail('התשובה ארוכה מדי.');
    const ast = answerTree(raw);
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
