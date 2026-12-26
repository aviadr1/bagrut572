/** Small helpers shared by the guided lessons of the topic `complex`. Not a unit: it is one level above them. */
import type { Color, Figure, Frame, Mark, Param, State, XY } from '../types';

/* ---------- numbers as LaTeX ---------- */
const n = (v: number) => String(Math.round(v * 100) / 100 || 0);
/** a+bi, with the usual shortcuts: 3-i, -2i, 0. */
export const alg = (a: number, b: number): string => {
  const re = n(a), im = n(Math.abs(b)), i = im === '1' ? 'i' : `${im}i`;
  if (im === '0') return re;
  return re === '0' ? (b < 0 ? '-' : '') + i : `${re}${b < 0 ? '-' : '+'}${i}`;
};
export const deg = (t: number): string => `${n(t)}^\\circ`;
export const cis = (r: number, t: number): string => `${n(r) === '1' ? '' : n(r)}\\,\\text{cis}\\,${deg(t)}`;
/** The same direction between 0 and 360. */
export const turn = (t: number): number => ((t % 360) + 360) % 360;
export const mul = ([a, b]: XY, [c, d]: XY): XY => [a * c - b * d, a * d + b * c];

/* ---------- pictures ---------- */
/** Frame of the Gauss plane from -size to size. */
export const plane = (size: number, label: string, aspect = 0.86): Frame => ({ label, x: [-size, size], aspect, xName: 'Re', yName: 'Im' });
export const gauss = (size: number, label: string, draw: Mark[], aspect = 0.86): Figure => ({ ...plane(size, label, aspect), draw });
/** Arrow from the origin to z, with a labelled point at its end. */
export const vec = (z: XY, color: Color, label?: string, dash = false): Mark[] => [
  ...(Math.hypot(...z) > 1e-9 ? [{ m: 'arrow', a: [0, 0], b: z, color, dash } as Mark] : []),
  { m: 'dot', at: z, color, label },
];
export const arrow = (a: XY, b: XY, color: Color, dash = false): Mark => ({ m: 'arrow', a, b, color, dash });
export const line = (a: XY, b: XY, color: Color = 'muted', dash = true): Mark => ({ m: 'seg', a, b, color, dash });
export const dot = (at: XY, color: Color, label?: string): Mark => ({ m: 'dot', at, color, label });
export const text = (at: XY, t: string, color?: Color): Mark => ({ m: 'text', at, text: t, color });
export const param = (id: string, label: string, min: number, max: number, step: number, init: number, show?: Param['show']): Param => ({ id, label, min, max, step, init, show });
export const angle = (id: string, label: string, min: number, max: number, step: number, init: number): Param => param(id, label, min, max, step, init, deg);

/* ---------- short forms of the content ---------- */
export const ok = (text: string, say: string) => ({ text, say, ok: true as const });
export const no = (text: string, say: string) => ({ text, say });
export const wrong = (text: string, say: string) => ({ text, say, wrong: true as const });
export const why = (text: string, w: string) => ({ text, why: w });
export const sub = (ask: string, ...options: { text: string; say: string; ok?: true }[]) => ({ ask, options });
export const tile = (answer: string, ...others: [tex: string, say: string][]) => ({ answer, others: others.map(([tex, say]) => ({ tex, say })) });
export const pair = <L extends string | Figure>(left: L, right: string, hint: string) => ({ left, right, hint });
export const near = (when: (s: State) => boolean, say: string) => ({ when, say });
export const miss = <V extends number | [number, number]>(value: V, say: string) => ({ value, say });
/** The dashed unit circle, or another circle around the origin. */
export const circle = (r = 1, color: Color = 'muted', at: XY = [0, 0], dash = true): Mark => ({ m: 'ring', at, r, color, dash });
/** z, z^2, ..., z^n for z = r cis t: a dot for each, an arrow to the last. */
export const powers = (r: number, t: number, n: number): Mark[] => Array.from({ length: n }, (_, k): XY => {
  const a = ((k + 1) * t * Math.PI) / 180, m = r ** (k + 1); return [m * Math.cos(a), m * Math.sin(a)];
}).flatMap((p, k): Mark[] => (k === n - 1 ? [{ m: 'arrow', a: [0, 0], b: p, color: 'b' }, dot(p, 'b', n === 1 ? 'z' : `z^${n}`)] : [dot(p, 'a', k === 0 ? 'z' : undefined)]));
/** Regular polygon with n corners on a circle around c; the first corner in direction t. */
export const ngon = (n: number, r: number, t: number, color: Color = 'a', c: XY = [0, 0], fill = false): Mark[] => {
  const pts = Array.from({ length: n }, (_, k): XY => { const a = ((t + (360 * k) / n) * Math.PI) / 180; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; });
  return [{ m: 'poly', pts, close: true, fill, color }, ...pts.map((p) => dot(p, color))];
};
