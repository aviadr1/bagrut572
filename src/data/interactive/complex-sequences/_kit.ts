/** Shared drawing helpers for the guided lessons of complex + geometric sequences. Not a lesson: it is one folder too high for the glob. */
import { polar, type Color, type Figure, type Frame, type Mark, type XY } from '../types';

/** A complex number as [modulus, degrees]. */
export type Cis = [number, number];
/** a_n of the sequence with first term a and ratio q. */
export const term = ([r, t]: Cis, [p, d]: Cis, n: number): Cis => [r * p ** (n - 1), t + (n - 1) * d];
export const at = ([r, t]: Cis): XY => polar(r, t);
/** Degrees brought to [0, 360). */
export const turn = (t: number) => ((t % 360) + 360) % 360;
/** Rounded, with a proper minus. */
export const nice = (v: number, digits = 2) => String(Number(v.toFixed(digits)) || 0);

interface Look { from?: number; labels?: number[] | 'all'; path?: boolean; rays?: number[]; color?: Color; pathColor?: Color; mark?: number[]; name?: string; hollow?: boolean }
/** Terms from..to: dots, the broken line between them, chosen rays from the origin and labels. */
export function terms(a: Cis, q: Cis, to: number, { from = 1, labels = 'all', path = true, rays = [], color = 'a', pathColor = 'muted', mark = [], name = 'a', hollow }: Look = {}): Mark[] {
  const ns = Array.from({ length: to - from + 1 }, (_, k) => from + k), p = (n: number) => at(term(a, q, n));
  return [
    ...rays.map((n): Mark => ({ m: 'arrow', a: [0, 0], b: p(n), color: mark.includes(n) ? 'b' : color, width: 2 })),
    ...(path && ns.length > 1 ? [{ m: 'poly', pts: ns.map(p), color: pathColor } as Mark] : []),
    ...ns.map((n): Mark => ({ m: 'dot', at: p(n), color: mark.includes(n) ? 'b' : color, r: 5, hollow, ...(labels === 'all' || labels.includes(n) ? { label: `${name}_${n > 9 ? `{${n}}` : n}` } : {}) })),
  ];
}
/** Frame of the Gauss plane: Re from -R to R. */
export const plane = (R: number, label: string, aspect = 0.8): Frame => ({ label, x: [-R, R], aspect, xName: 'Re', yName: 'Im' });
export const gauss = (R: number, label: string, draw: Mark[], aspect = 0.8): Figure => ({ ...plane(R, label, aspect), draw });
/** Steps laid tip to tail: the partial sums S_0..S_n. */
export function sums(a: Cis, q: Cis, n: number): XY[] {
  const out: XY[] = [[0, 0]];
  for (let k = 1; k <= n; k++) { const [x, y] = at(term(a, q, k)), [u, v] = out[k - 1]; out.push([u + x, v + y]); }
  return out;
}
export const deg = (v: number) => `${v}^\\circ`;
/** The walk S_0, S_1, ..., S_n as arrows; the last point is marked. */
export function walk(a: Cis, q: Cis, n: number, { end = true, color = 'a' as Color, label = '' } = {}): Mark[] {
  const p = sums(a, q, n);
  return [...p.slice(1).map((b, k): Mark => ({ m: 'arrow', a: p[k], b, color, width: 2 })), { m: 'dot', at: [0, 0], color: 'fg', r: 4 }, ...(end && n ? [{ m: 'dot', at: p[n], color: 'b', r: 5, ...(label ? { label } : {}) } as Mark] : [])];
}
