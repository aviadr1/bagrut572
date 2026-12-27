/** Graphs with whole-number extrema and zeros, for units, simulations and exercises. Loaded by plain node too, so only type imports. */
import type { Curve, Tone } from '../../types';
export type Pt = [number, number];
type F = (x: number) => number;

/** A broken line through the points. Undefined outside them. */
export const broken = (pts: Pt[]): F => (x) => {
  for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1]!, pts[i]!]; if (x >= a[0] && x <= b[0]) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); }
  return NaN;
};
/** A smooth graph. The inner points are its extrema; the first and last piece are parabolas with their vertex at the nearest extremum.
 * Between two extrema the graph passes the middle height exactly in the middle, so opposite heights give a whole zero. */
export const wave = (pts: Pt[]): F => (x) => {
  const n = pts.length;
  for (let i = 1; i < n; i++) {
    const [a, b] = [pts[i - 1]!, pts[i]!]; if (x < a[0] || x > b[0]) continue;
    const t = (x - a[0]) / (b[0] - a[0]), d = b[1] - a[1];
    return i === 1 ? b[1] - d * (1 - t) ** 2 : i === n - 1 ? a[1] + d * t ** 2 : a[1] + d * (3 * t * t - 2 * t ** 3);
  }
  return NaN;
};
const s = (v: number) => `(${+v.toFixed(6)})`;
/** The same graphs as data for a figure of an exercise. */
export const brokenCurves = (pts: Pt[], color: Tone = 1): Curve[] => pts.slice(1).map((b, i) => {
  const a = pts[i]!; return { f: `${s(a[1])}+${s((b[1] - a[1]) / (b[0] - a[0]))}*(x-${s(a[0])})`, from: a[0], to: b[0], color };
});
export const waveCurves = (pts: Pt[], color: Tone = 1): Curve[] => pts.slice(1).map((b, i) => {
  const a = pts[i]!, w = b[0] - a[0], d = b[1] - a[1], t = `((x-${s(a[0])})/${w})`;
  const f = i === 0 ? `${s(b[1])}-${s(d)}*(1-${t})^2` : i === pts.length - 2 ? `${s(a[1])}+${s(d)}*${t}^2` : `${s(a[1])}+${s(d)}*(3*${t}^2-2*${t}^3)`;
  return { f, from: a[0], to: b[0], color };
});

/** Zeros -3, 1, 5. Maximum (-1,3), minimum (3,-3). Ends (-4,-3.75) and (6,3.75). */
export const HILLS: Pt[] = [[-4, -3.75], [-1, 3], [3, -3], [6, 3.75]];
/** Touches the x axis at (2,0). Zero at -4. Maximum (-2,4), minimum (2,0). Ends (-5,-5) and (5,4.5). */
export const TOUCH: Pt[] = [[-5, -5], [-2, 4], [2, 0], [5, 4.5]];
/** The broken line of the shifts: zeros -3, 1, 3. Ends (-4,-1) and (5,2), corners (-1,2) and (2,-1). */
export const ZIGZAG: Pt[] = [[-4, -1], [-1, 2], [2, -1], [5, 2]];
