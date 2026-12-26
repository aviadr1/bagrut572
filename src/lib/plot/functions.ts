/** Functions used by the calculus simulations, with exact derivatives and antiderivatives (checked numerically in tests). */
type F = (x: number) => number;
const { exp, log, abs } = Math;
export interface Study { id: string; tex: string; f: F; f1: F; f2: F; t1: string; t2: string; x: [number, number]; y: [number, number]; y1: [number, number]; y2: [number, number]; from?: number; ext: { x: number; tex: string; kind: 'מקסימום' | 'מינימום' }[]; inf: { x: number; tex: string }[] }
export const STUDIES: Study[] = [
  { id: 'xe', tex: 'xe^{-x}', f: (x) => x * exp(-x), f1: (x) => (1 - x) * exp(-x), f2: (x) => (x - 2) * exp(-x), t1: '(1-x)e^{-x}', t2: '(x-2)e^{-x}', x: [-0.9, 6], y: [-1, 0.6], y1: [-0.6, 1.6], y2: [-2.4, 0.6], ext: [{ x: 1, tex: '1', kind: 'מקסימום' }], inf: [{ x: 2, tex: '2' }] },
  { id: 'gauss', tex: 'e^{-x^2}', f: (x) => exp(-x * x), f1: (x) => -2 * x * exp(-x * x), f2: (x) => (4 * x * x - 2) * exp(-x * x), t1: '-2xe^{-x^2}', t2: '(4x^2-2)e^{-x^2}', x: [-2.8, 2.8], y: [-0.3, 1.3], y1: [-1.2, 1.2], y2: [-2.4, 1.4], ext: [{ x: 0, tex: '0', kind: 'מקסימום' }], inf: [{ x: -Math.SQRT1_2, tex: '-\\frac{1}{\\sqrt2}' }, { x: Math.SQRT1_2, tex: '\\frac{1}{\\sqrt2}' }] },
  { id: 'lnx', tex: '\\frac{\\ln x}{x}', f: (x) => (x > 0 ? log(x) / x : NaN), f1: (x) => (x > 0 ? (1 - log(x)) / (x * x) : NaN), f2: (x) => (x > 0 ? (2 * log(x) - 3) / x ** 3 : NaN), t1: '\\frac{1-\\ln x}{x^2}', t2: '\\frac{2\\ln x-3}{x^3}', x: [-0.6, 9], y: [-0.8, 0.6], y1: [-0.3, 1.1], y2: [-1.1, 0.3], from: 0.05, ext: [{ x: Math.E, tex: 'e', kind: 'מקסימום' }], inf: [{ x: exp(1.5), tex: 'e^{1.5}' }] },
  { id: 'x2e', tex: 'x^2e^{x}', f: (x) => x * x * exp(x), f1: (x) => (x * x + 2 * x) * exp(x), f2: (x) => (x * x + 4 * x + 2) * exp(x), t1: '(x^2+2x)e^{x}', t2: '(x^2+4x+2)e^{x}', x: [-7, 1.2], y: [-0.4, 1.5], y1: [-0.8, 1.5], y2: [-0.8, 2.2], ext: [{ x: -2, tex: '-2', kind: 'מקסימום' }, { x: 0, tex: '0', kind: 'מינימום' }], inf: [{ x: -2 - Math.SQRT2, tex: '-2-\\sqrt2' }, { x: -2 + Math.SQRT2, tex: '-2+\\sqrt2' }] },
  { id: 'xln', tex: 'x\\ln x', f: (x) => (x > 0 ? x * log(x) : NaN), f1: (x) => (x > 0 ? log(x) + 1 : NaN), f2: (x) => (x > 0 ? 1 / x : NaN), t1: '\\ln x+1', t2: '\\frac1x', x: [-0.3, 3.2], y: [-0.8, 2], y1: [-2, 2.6], y2: [-1, 4], from: 0.01, ext: [{ x: exp(-1), tex: '\\frac1e', kind: 'מינימום' }], inf: [] },
];
export interface Integrand { /** A sum, written in brackets before dx. */ sum?: true; id: string; tex: string; f: F; F: F; Ftex: string; x: [number, number]; y: [number, number]; min: number; a: number; b: number; magnets: number[]; zeros: number[] }
export const INTEGRANDS: Integrand[] = [
  { id: 'inv', tex: '\\frac1x', f: (x) => 1 / x, F: (x) => log(abs(x)), Ftex: '\\ln x', x: [-0.4, 6], y: [-0.4, 3], min: 0.2, a: 1, b: 4, magnets: [Math.E], zeros: [] },
  { id: 'exp', tex: 'e^x', f: exp, F: exp, Ftex: 'e^x', x: [-3, 2.4], y: [-1, 8], min: -3, a: -1, b: 1, magnets: [Math.log(2)], zeros: [] },
  { id: 'exp2', tex: 'e^x-2', sum: true, f: (x) => exp(x) - 2, F: (x) => exp(x) - 2 * x, Ftex: 'e^x-2x', x: [-1.6, 2.2], y: [-2.6, 4.6], min: -1.6, a: 0, b: 1.8, magnets: [Math.log(2)], zeros: [Math.log(2)] },
  { id: 'odd', tex: 'xe^{-x^2}', f: (x) => x * exp(-x * x), F: (x) => -exp(-x * x) / 2, Ftex: '-\\frac12e^{-x^2}', x: [-2.6, 2.6], y: [-0.6, 0.6], min: -2.5, a: -0.5, b: 2, magnets: [], zeros: [0] },
];
/** Area between the graph and the axis: the interval is split at the zeros. */
export function trueArea(g: Integrand, a: number, b: number): number {
  const cuts = [a, ...g.zeros.filter((z) => z > a && z < b), b]; let s = 0; for (let i = 1; i < cuts.length; i++) s += abs(g.F(cuts[i]) - g.F(cuts[i - 1])); return s;
}
export interface Trans { a: number; h: number; k: number; flip: boolean; abs: 'none' | 'out' | 'in' }
export const ID: Trans = { a: 1, h: 0, k: 0, flip: false, abs: 'none' };
/** y = a f(±(x-h)) + k, then |y| or x -> |x|. */
export const transform = (f: F, t: Trans, bare = false): F => {
  const G = (x: number) => t.a * f(t.flip ? -(x - t.h) : x - t.h) + t.k; if (bare || t.abs === 'none') return G; return t.abs === 'out' ? (x) => abs(G(x)) : (x) => G(abs(x));
};
/** Same graph? Compared on a grid, so e^{x+1} and e·e^x count as equal. */
export function sameGraph(f: F, g: F, lo = -5, hi = 5): boolean {
  for (let x = lo + 0.013; x < hi; x += 0.17) { const u = f(x); const v = g(x); const fu = Number.isFinite(u); if (fu !== Number.isFinite(v)) return false; if (fu && abs(u - v) > 1e-6 * Math.max(1, abs(u))) return false; } return true;
}
/** Doubling time (q > 1) or half-life (0 < q < 1). */
export const turnover = (q: number): number | null => (q <= 0 || q === 1 ? null : log(q > 1 ? 2 : 0.5) / log(q));
