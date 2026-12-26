/** Small helpers shared by the guided lessons of the topic `complex`. Not a unit: it is one level above them. */
import type { Color, Mark, XY } from '../types';

const n = (v: number) => String(Math.round(v * 100) / 100 || 0);
/** a+bi as LaTeX, with the usual shortcuts: 3-i, -2i, 0. */
export const alg = (a: number, b: number): string => {
  const re = n(a), im = n(Math.abs(b)), i = im === '1' ? 'i' : `${im}i`;
  if (im === '0') return re;
  return re === '0' ? (b < 0 ? '-' : '') + i : `${re}${b < 0 ? '-' : '+'}${i}`;
};
export const mul = ([a, b]: XY, [c, d]: XY): XY => [a * c - b * d, a * d + b * c];
/** Arrow from the origin to z, with a labelled point at its end. */
export const vec = (z: XY, color: Color, label?: string, dash = false): Mark[] => [
  ...(Math.hypot(...z) > 1e-9 ? [{ m: 'arrow', a: [0, 0], b: z, color, dash } as Mark] : []),
  { m: 'dot', at: z, color, label },
];
