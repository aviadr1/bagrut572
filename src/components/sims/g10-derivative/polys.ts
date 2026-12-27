/** Polynomials of the simulations of this topic, with their derivatives. Checked in tests/topics/g10-derivative.test.ts. */
export interface Poly { id: string; tex: string; dtex: string; f: (x: number) => number; d: (x: number) => number; x: [number, number]; y: [number, number]; dy: [number, number]; /** zeros of the derivative, in order */ zeros: { x: number; kind: 'מקסימום' | 'מינימום' | 'לא קיצון' }[] }
export const POLYS: Poly[] = [
  { id: 'cubic', tex: 'x^3-3x', dtex: '3x^2-3', f: (x) => x ** 3 - 3 * x, d: (x) => 3 * x * x - 3, x: [-2.5, 2.5], y: [-4.2, 4.2], dy: [-4.5, 9.5], zeros: [{ x: -1, kind: 'מקסימום' }, { x: 1, kind: 'מינימום' }] },
  { id: 'parabola', tex: 'x^2-2x', dtex: '2x-2', f: (x) => x * x - 2 * x, d: (x) => 2 * x - 2, x: [-1.6, 3.6], y: [-1.9, 5.2], dy: [-5.2, 5.2], zeros: [{ x: 1, kind: 'מינימום' }] },
  { id: 'step', tex: '(x-1)^3+1', dtex: '3(x-1)^2', f: (x) => (x - 1) ** 3 + 1, d: (x) => 3 * (x - 1) ** 2, x: [-0.8, 2.8], y: [-3.2, 5.2], dy: [-1.8, 7.8], zeros: [{ x: 1, kind: 'לא קיצון' }] },
  { id: 'quartic', tex: 'x^4-2x^2', dtex: '4x^3-4x', f: (x) => x ** 4 - 2 * x * x, d: (x) => 4 * x ** 3 - 4 * x, x: [-1.8, 1.8], y: [-1.7, 2.9], dy: [-6.5, 6.5], zeros: [{ x: -1, kind: 'מינימום' }, { x: 0, kind: 'מקסימום' }, { x: 1, kind: 'מינימום' }] },
];
export const polyOf = (id: string): Poly => POLYS.find((q) => q.id === id) ?? POLYS[0]!;
/** Different real solutions of x^3-3x=k. */
export const cubicCount = (k: number): number => (Math.abs(Math.abs(k) - 2) < 1e-9 ? 2 : Math.abs(k) < 2 ? 3 : 1);
/** x values where f = k inside [a, b], by scanning and bisection; touching points come from the extrema. */
export function meets(q: Poly, k: number): number[] {
  const [a, b] = q.x, n = 700, out: number[] = [];
  for (const z of q.zeros) if (Math.abs(q.f(z.x) - k) < 1e-9) out.push(z.x);
  for (let i = 0; i < n; i++) {
    let l = a + ((b - a) * i) / n, r = a + ((b - a) * (i + 1)) / n;
    if (Math.abs(q.f(l) - k) < 1e-9) { if (!out.some((v) => Math.abs(v - l) < 0.02)) out.push(l); continue; }
    if ((q.f(l) - k) * (q.f(r) - k) >= 0) continue;
    for (let j = 0; j < 40; j++) { const m = (l + r) / 2; if ((q.f(l) - k) * (q.f(m) - k) <= 0) r = m; else l = m; }
    if (!out.some((v) => Math.abs(v - l) < 0.02)) out.push(l);
  }
  return out.sort((u, v) => u - v);
}
