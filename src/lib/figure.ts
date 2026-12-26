/** Data behind exercise figures: expressions, projection of solids, and a validity check used by the tests. No DOM. */
import type { Curve, Figure, SolidFigure } from '../data/types';

type Fn = (v: number) => number;
const FUNCS: Record<string, Fn | undefined> = { sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, sin: Math.sin, cos: Math.cos, tan: Math.tan };
const TOKEN = /\s*(\d+(?:\.\d+)?|sqrt|abs|exp|ln|sin|cos|tan|pi|[xte]|[-+*/^()])/y;

/** Compiles "x*e^(-x)" to a function of x (or t). Juxtaposition multiplies: "2x", "xe^x". -x^2 is -(x^2). Throws on a bad expression. */
export function compile(src: string): Fn {
  const tokens: string[] = [];
  TOKEN.lastIndex = 0;
  const text = src.trim();
  while (TOKEN.lastIndex < text.length) {
    const from = TOKEN.lastIndex, m = TOKEN.exec(text);
    if (!m) throw new Error(`"${src}": unexpected "${text.slice(from, from + 5)}"`);
    tokens.push(m[1]!);
  }
  let i = 0;
  const fail = (): never => { throw new Error(`"${src}": unexpected ${tokens[i] ? `"${tokens[i]}"` : 'end'}`); };
  const sum = (): Fn => {
    let a = product();
    while (tokens[i] === '+' || tokens[i] === '-') { const op = tokens[i++], l = a, r = product(); a = op === '+' ? (v) => l(v) + r(v) : (v) => l(v) - r(v); }
    return a;
  };
  const product = (): Fn => {
    let a = signed();
    for (;;) {
      const t = tokens[i];
      if (t === undefined || t === '+' || t === '-' || t === ')') return a;
      const l = a;
      if (t === '/') { i++; const r = signed(); a = (v) => l(v) / r(v); }
      else { if (t === '*') i++; const r = t === '*' ? signed() : power(); a = (v) => l(v) * r(v); }
    }
  };
  const signed = (): Fn => { if (tokens[i] === '-') { i++; const a = signed(); return (v) => -a(v); } return power(); };
  const power = (): Fn => { const a = atom(); if (tokens[i] !== '^') return a; i++; const b = signed(); return (v) => a(v) ** b(v); };
  const atom = (): Fn => {
    const t = tokens[i];
    if (t === undefined) return fail();
    if (/^\d/.test(t)) { i++; return () => Number(t); }
    if (t === 'x' || t === 't') { i++; return (v) => v; }
    if (t === 'e' || t === 'pi') { i++; const c = t === 'e' ? Math.E : Math.PI; return () => c; }
    const g = FUNCS[t];
    if (g && tokens[i + 1] !== '(') { i++; return fail(); }
    if (g) i++;
    if (tokens[i] !== '(') return fail();
    i++;
    const a = sum();
    if (tokens[i] !== ')') return fail();
    i++;
    return g ? (v) => g(a(v)) : a;
  };
  const f = sum();
  if (i < tokens.length) fail();
  return f;
}

const STEPS = 240;
/** Points of a parametric curve; undefined points are dropped. */
export function trace(f: [string, string], from: number, to: number): { x: number; y: number }[] {
  const [X, Y] = [compile(f[0]), compile(f[1])];
  return Array.from({ length: STEPS + 1 }, (_, i) => { const t = from + ((to - from) * i) / STEPS; return { x: X(t), y: Y(t) }; })
    .filter((q) => Number.isFinite(q.x) && Number.isFinite(q.y));
}

type P3 = [number, number, number];
const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Parallel projection of a convex solid to a drawing `width` units wide. An edge is hidden when no face next to it is seen. */
export function project(s: Pick<SolidFigure, 'points' | 'faces' | 'az' | 'el'>, width: number, pad = 28) {
  const { points, faces = [], az = 28, el = 17 } = s, rad = Math.PI / 180;
  const [ca, sa, ce, se] = [Math.cos(az * rad), Math.sin(az * rad), Math.cos(el * rad), Math.sin(el * rad)];
  const flat = ([x, y, z]: P3): [number, number] => [-sa * x + ca * y, se * ca * x + se * sa * y - ce * z];
  const raw = Object.entries(points).map(([n, q]) => [n, flat(q)] as const);
  const xs = raw.map(([, q]) => q[0]), ys = raw.map(([, q]) => q[1]);
  const left = Math.min(...xs), top = Math.min(...ys), spanX = Math.max(...xs) - left || 1, spanY = Math.max(...ys) - top || 1;
  const k = Math.min((width - 2 * pad) / spanX, (width * 0.9) / spanY);
  const at: Record<string, [number, number]> = Object.fromEntries(raw.map(([n, q]) => [n, [(q[0] - left) * k + pad, (q[1] - top) * k + pad]]));
  const view: P3 = [ce * ca, ce * sa, se], names = [...new Set(faces.flat())];
  const mid = [0, 1, 2].map((i) => names.reduce((t, n) => t + points[n]![i]!, 0) / (names.length || 1)) as P3;
  const edges = new Map<string, { a: string; b: string; seen: boolean }>();
  for (const face of faces) {
    const o = points[face[0]!]!;
    let n = cross(sub(points[face[1]!]!, o), sub(points[face[2]!]!, o));
    if (dot(n, sub(o, mid)) < 0) n = [-n[0], -n[1], -n[2]];
    const seen = dot(n, view) > 1e-9;
    face.forEach((a, i) => {
      const b = face[(i + 1) % face.length]!, key = [a, b].sort().join('|');
      edges.set(key, { a, b, seen: seen || (edges.get(key)?.seen ?? false) });
    });
  }
  return { at, edges: [...edges.values()], w: spanX * k + 2 * pad, h: spanY * k + 2 * pad };
}

/** Everything wrong with a figure, in words. Empty when it can be drawn. */
export function figureProblems(fig: Figure): string[] {
  const bad: string[] = [];
  if (!fig.alt?.trim()) bad.push('empty alt');
  const numbers = (v: unknown, path: string): void => {
    if (typeof v === 'number') { if (!Number.isFinite(v)) bad.push(`${path} is not finite`); }
    else if (v && typeof v === 'object') for (const [k, w] of Object.entries(v)) numbers(w, `${path}.${k}`);
  };
  numbers(fig, fig.kind);
  if (fig.kind === 'solid') {
    const used = [...(fig.faces ?? []).flat(), ...(fig.shade ?? []).flatMap((s) => s.of), ...(fig.segments ?? []).flatMap((s) => [s.from, s.to]), ...(fig.dots ?? []), ...(fig.angles ?? []).flatMap((a) => [a.at, a.from, a.to])];
    for (const n of new Set(used)) if (!fig.points[n]) bad.push(`unknown point ${n}`);
    for (const f of fig.faces ?? []) if (f.length < 3) bad.push('a face needs 3 points');
    return bad;
  }
  if (!(fig.x[1] > fig.x[0]) || !(fig.y[1] > fig.y[0])) bad.push('empty range');
  const attempt = (what: string, run: () => boolean) => {
    try { if (!run()) bad.push(`${what} is not visible in the plot`); } catch (e) { bad.push((e as Error).message); }
  };
  const inside = (x: number, y: number) => x >= fig.x[0] && x <= fig.x[1] && y >= fig.y[0] && y <= fig.y[1];
  const sampled = (f: string, a: number, b: number) => { const g = compile(f); return Array.from({ length: STEPS + 1 }, (_, i) => { const x = a + ((b - a) * i) / STEPS; return { x, y: g(x) }; }); };
  const points = (c: Curve) => typeof c.f === 'string' ? sampled(c.f, c.from ?? fig.x[0], c.to ?? fig.x[1]) : trace(c.f, c.from!, c.to!);
  for (const c of fig.curves ?? []) {
    if (typeof c.f !== 'string' && (c.from === undefined || c.to === undefined)) bad.push('a curve in t needs from and to');
    else attempt(`curve ${c.f}`, () => points(c).some((q) => inside(q.x, q.y)));
  }
  for (const a of fig.areas ?? []) for (const f of [a.f, a.g ?? '0']) attempt(`area ${f}`, () => a.b > a.a && sampled(f, a.a, a.b).every((q) => Number.isFinite(q.y)));
  for (const q of fig.points ?? []) if (!inside(...q.at)) bad.push(`point ${q.label ?? q.at} is outside the plot`);
  return bad;
}
