/** Pure maths behind the simulations. No React, no DOM: everything here is unit tested. */
export interface P { x: number; y: number }
export interface Polar { r: number; deg: number }

export const p = (x: number, y: number): P => ({ x, y });
export const add = (a: P, b: P): P => p(a.x + b.x, a.y + b.y);
export const sub = (a: P, b: P): P => p(a.x - b.x, a.y - b.y);
export const scale = (a: P, k: number): P => p(a.x * k, a.y * k);
export const lerp = (a: P, b: P, t: number): P => p(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
export const mul = (a: P, b: P): P => p(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
export const conj = (a: P): P => p(a.x, -a.y);
export const abs = (a: P): number => Math.hypot(a.x, a.y);
export const dist = (a: P, b: P): number => Math.hypot(a.x - b.x, a.y - b.y);
export const dot = (a: P, b: P): number => a.x * b.x + a.y * b.y;
/** 1/z, or null for z = 0. */
export const inv = (a: P): P | null => { const m = dot(a, a); return m < 1e-18 ? null : p(a.x / m, -a.y / m); };
export const rad = (deg: number): number => (deg * Math.PI) / 180;
export const mod = (a: number, m: number): number => { const v = ((a % m) + m) % m; return v === m ? 0 : v; };
/** Argument in [0,360), or null for z = 0. */
export const argDeg = (a: P): number | null => (abs(a) < 1e-9 ? null : mod((Math.atan2(a.y, a.x) * 180) / Math.PI, 360));
export const toP = (z: Polar): P => p(z.r * Math.cos(rad(z.deg)), z.r * Math.sin(rad(z.deg)));
export const toPolar = (a: P): Polar => ({ r: abs(a), deg: argDeg(a) ?? 0 });
export const powPolar = (z: Polar, n: number): Polar => ({ r: z.r ** n, deg: mod(z.deg * n, 360) });
export const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
export const snap = (v: number, step: number): number => { const n = Math.round(v / step) * step; return Math.round(n * 1e6) / 1e6 || 0; };
export const near = (a: number, b: number, eps = 1e-6): boolean => Math.abs(a - b) < eps;
export const gcd = (a: number, b: number): number => { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) [a, b] = [b, a % b]; return a; };
/** Signed angular difference a-b in (-180,180]. */
export const angDiff = (a: number, b: number): number => { const d = mod(a - b, 360); return d > 180 ? d - 360 : d; };

/** Polar snap: whole degrees with magnets at multiples of 15 and 36, modulus in steps with a magnet at 1. */
export function snapPolar(z: P, o: { rStep?: number; rMax?: number; rMin?: number; magnet?: number; degStep?: number } = {}): Polar {
  const { rStep = 0.05, rMax = 2, rMin = 0, magnet = 2.5, degStep = 1 } = o;
  const raw = toPolar(z);
  let deg = snap(raw.deg, degStep);
  for (const m of [15, 36]) { const c = Math.round(raw.deg / m) * m; if (Math.abs(raw.deg - c) <= magnet) { deg = c; break; } }
  let r = snap(raw.r, rStep);
  if (Math.abs(raw.r - 1) < 0.05) r = 1;
  return { r: clamp(r, rMin, rMax), deg: mod(deg, 360) };
}

/* ---------- geometric sequences ---------- */
/** z_n = z1 q^(n-1), n = 1..count. Angles stay exact when the inputs are whole degrees. */
export const geoTerm = (z1: Polar, q: Polar, n: number): Polar => ({ r: n === 1 ? z1.r : z1.r * q.r ** (n - 1), deg: mod(z1.deg + (n - 1) * q.deg, 360) });
export const geoTerms = (z1: Polar, q: Polar, count: number): Polar[] => Array.from({ length: count }, (_, i) => geoTerm(z1, q, i + 1));
export const isReal = (z: Polar): boolean => z.r < 1e-12 || near(mod(z.deg, 180), 0, 1e-6) || near(mod(z.deg, 180), 180, 1e-6);
export const isImag = (z: Polar): boolean => z.r > 1e-12 && near(mod(z.deg, 180), 90, 1e-6);
/** For |q| = 1 with whole-degree argument: number of distinct terms and how many times they wind round. */
export function polygonOf(q: Polar): { k: number; turns: number } | null {
  if (!near(q.r, 1) || !near(q.deg, Math.round(q.deg))) return null;
  const d = Math.round(mod(q.deg, 360));
  const g = gcd(360, d) || 360;
  const k = 360 / g; const t = d / g;
  return { k, turns: Math.min(t, k - t) };
}
/** S_n of a complex geometric sequence, summed term by term (valid for q = 1 as well). */
export function partialSums(a1: P, q: P, n: number): P[] {
  const out: P[] = [p(0, 0)]; let t = a1; let s = p(0, 0);
  for (let i = 0; i < n; i++) { s = add(s, t); out.push(s); t = mul(t, q); }
  return out;
}
/** a1/(1-q): the limit when |q|<1 and the centre of the spiral of sums for every q != 1. */
export function sumCentre(a1: P, q: P): P | null { const d = inv(sub(p(1, 0), q)); return d && mul(a1, d); }
export const geoSumReal = (a1: number, q: number, n: number): number => (near(q, 1, 1e-12) ? a1 * n : (a1 * (q ** n - 1)) / (q - 1));

/* ---------- roots ---------- */
export const nthRoots = (w: Polar, n: number): Polar[] => Array.from({ length: n }, (_, k) => ({ r: w.r ** (1 / n), deg: mod((w.deg + 360 * k) / n, 360) }));

/* ---------- implicit curves ---------- */
export interface Box { x0: number; x1: number; y0: number; y1: number }
/** Marching squares: line segments where f = 0. Cells with a non-finite corner are skipped. */
export function contour(f: (x: number, y: number) => number, b: Box, nx = 90, ny = 90): [P, P][] {
  const dx = (b.x1 - b.x0) / nx; const dy = (b.y1 - b.y0) / ny;
  const v: number[][] = [];
  for (let j = 0; j <= ny; j++) { v.push([]); for (let i = 0; i <= nx; i++) v[j].push(f(b.x0 + i * dx, b.y0 + j * dy) || 1e-12); }
  const out: [P, P][] = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const c = [v[j][i], v[j][i + 1], v[j + 1][i + 1], v[j + 1][i]];
    if (!c.every(Number.isFinite)) continue;
    const X = b.x0 + i * dx; const Y = b.y0 + j * dy;
    const e: P[] = [];
    const cut = (s: number, t: number) => s / (s - t);
    if (c[0] > 0 !== c[1] > 0) e.push(p(X + dx * cut(c[0], c[1]), Y));
    if (c[1] > 0 !== c[2] > 0) e.push(p(X + dx, Y + dy * cut(c[1], c[2])));
    if (c[2] > 0 !== c[3] > 0) e.push(p(X + dx * cut(c[3], c[2]), Y + dy));
    if (c[3] > 0 !== c[0] > 0) e.push(p(X, Y + dy * cut(c[0], c[3])));
    if (e.length === 2) out.push([e[0], e[1]]);
    else if (e.length === 4) {
      const mid = f(X + dx / 2, Y + dy / 2) > 0;
      if (mid === c[0] > 0) out.push([e[0], e[1]], [e[2], e[3]]); else out.push([e[3], e[0]], [e[1], e[2]]);
    }
  }
  return out;
}
/** |z-a| = k|z-b|, k != 1. */
export function apollonius(a: P, b: P, k: number): { c: P; r: number } | null {
  if (near(k, 1, 1e-9)) return null;
  const m = 1 - k * k;
  return { c: scale(sub(a, scale(b, k * k)), 1 / m), r: Math.abs((k * dist(a, b)) / m) };
}
/** Intersection of lines p+t*u and q+s*v, null when parallel. */
export function meet(a: P, u: P, b: P, v: P): P | null {
  const d = u.x * v.y - u.y * v.x; if (Math.abs(d) < 1e-9) return null;
  const w = sub(b, a); return add(a, scale(u, (w.x * v.y - w.y * v.x) / d));
}
export const perp = (a: P): P => p(-a.y, a.x);
/** Point on line F1M equidistant from F2 and M: traces an ellipse (|F1F2|<|F1M|) or a hyperbola (>). */
export const foldPoint = (f1: P, f2: P, m: P): P | null => meet(f1, sub(m, f1), lerp(f2, m, 0.5), perp(sub(m, f2)));

/* ---------- 3D ---------- */
export type V3 = [number, number, number];
export const v3 = {
  add: (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a: V3): number => Math.hypot(a[0], a[1], a[2]),
  lerp: (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
};
/** Orthographic-ish camera: yaw about z, pitch above the horizon, mild perspective. Returns plot coords and depth. */
export function project(v: V3, yaw: number, pitch: number, persp = 18): P & { d: number } {
  const cy = Math.cos(rad(yaw)); const sy = Math.sin(rad(yaw)); const cp = Math.cos(rad(pitch)); const sp = Math.sin(rad(pitch));
  const x = v[0] * cy - v[1] * sy; const y = v[0] * sy + v[1] * cy;
  const d = y * cp - v[2] * sp; // away from the viewer
  const k = persp / Math.max(1, persp + d);
  return { x: x * k, y: (y * sp + v[2] * cp) * k, d };
}
/** Unit vector pointing from the scene to the viewer. */
export const toViewer = (yaw: number, pitch: number): V3 => { const c = Math.cos(rad(pitch)); return [-c * Math.sin(rad(yaw)), -c * Math.cos(rad(yaw)), Math.sin(rad(pitch))]; };
/** Edges of a convex solid, each marked hidden when no face touching it looks at the viewer. */
export function solidEdges(verts: V3[], faces: number[][], view: V3): { a: number; b: number; hidden: boolean }[] {
  const mid = v3.mul(verts.reduce(v3.add), 1 / verts.length); const map = new Map<string, { a: number; b: number; hidden: boolean }>();
  for (const f of faces) {
    let n = v3.cross(v3.sub(verts[f[1]], verts[f[0]]), v3.sub(verts[f[2]], verts[f[0]])); if (v3.dot(n, v3.sub(verts[f[0]], mid)) < 0) n = v3.mul(n, -1);
    const seen = v3.dot(n, view) > 1e-9;
    f.forEach((a, i) => { const b = f[(i + 1) % f.length]; const k = a < b ? `${a}-${b}` : `${b}-${a}`; const e = map.get(k); if (e) e.hidden = e.hidden && !seen; else map.set(k, { a, b, hidden: !seen }); });
  }
  return [...map.values()];
}
export type LinePlane = { kind: 'meet'; t: number; point: V3; angle: number } | { kind: 'parallel'; dist: number } | { kind: 'inside' } | { kind: 'invalid' };
/** Line A + t·u against plane n·X + d = 0. */
export function linePlane(A: V3, u: V3, n: V3, d: number): LinePlane {
  if (v3.len(u) < 1e-9 || v3.len(n) < 1e-9) return { kind: 'invalid' };
  const nu = v3.dot(n, u); const na = v3.dot(n, A) + d;
  if (Math.abs(nu) < 1e-9) return Math.abs(na) < 1e-9 ? { kind: 'inside' } : { kind: 'parallel', dist: Math.abs(na) / v3.len(n) };
  const t = -na / nu;
  return { kind: 'meet', t, point: v3.add(A, v3.mul(u, t)), angle: (Math.asin(clamp(Math.abs(nu) / (v3.len(n) * v3.len(u)), 0, 1)) * 180) / Math.PI };
}

/* ---------- calculus ---------- */
export function riemann(f: (x: number) => number, a: number, b: number, n: number): number {
  const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h;
}
export function simpson(f: (x: number) => number, a: number, b: number, n = 400): number {
  const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3;
}

/* ---------- numbers to LaTeX ---------- */
export function fmt(n: number, d = 2): string {
  if (!Number.isFinite(n)) return '?';
  if (Math.abs(n) >= 1e5) { const e = Math.floor(Math.log10(Math.abs(n))); return `${fmt(n / 10 ** e, 2)}\\cdot10^{${e}}`; }
  const s = n.toFixed(d);
  const t = d > 0 ? s.replace(/\.?0+$/, '') : s;
  return t === '-0' ? '0' : t;
}
/** "= 2.5" when the shown value is exact, "\approx 0.33" when it was rounded. */
export const eq = (n: number, d = 2): string => `${Math.abs(n - Number(n.toFixed(d))) < 1e-9 && Math.abs(n) < 1e5 ? '=' : '\\approx'} ${fmt(n, d)}`;
const exact = (n: number, d: number) => Math.abs(n - Number(n.toFixed(d))) < 1e-9;
export const cTex = (z: P, d = 2): string => {
  const a = fmt(z.x, d); const b = fmt(z.y, d);
  if (b === '0') return a;
  const im = b === '1' ? 'i' : b === '-1' ? '-i' : `${b}i`;
  if (a === '0') return im;
  return im.startsWith('-') ? `${a}${im}` : `${a}+${im}`;
};
export const cEq = (z: P, d = 2): string => `${exact(z.x, d) && exact(z.y, d) ? '=' : '\\approx'} ${cTex(z, d)}`;
export const cis = (z: Polar, d = 2): string => { const r = fmt(z.r, d); return r === '0' ? '0' : `${r === '1' ? '' : `${r}\\,`}\\text{cis}\\,${fmt(z.deg, 1)}^\\circ`; };
/** Signed term for building equations: "+3", "-2", "" for 0. */
export const sgn = (n: number, d = 2): string => { const s = fmt(n, d); return s === '0' ? '' : s.startsWith('-') ? s : `+${s}`; };
/** (x-a)^2, or x^2 when a = 0. */
export const sq = (v: string, a: number): string => (fmt(a) === '0' ? `${v}^2` : `(${v}${sgn(-a)})^2`);
