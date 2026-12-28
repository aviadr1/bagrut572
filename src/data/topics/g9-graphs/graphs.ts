/** Helper curves with integer extrema and zeros for g9-graphs figures, exercises, and guided lessons. */
import type { Curve, Tone } from '../../types';

export type Pt = [number, number];
type F = (x: number) => number;

/** Piecewise-linear function through pts. Undefined outside [pts[0][0], pts.at(-1)[0]]. */
export const broken = (pts: Pt[]): F => (x) => {
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = [pts[i - 1]!, pts[i]!];
    if (x >= a[0] && x <= b[0]) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
  }
  return NaN;
};

/** Smooth wave through extrema pts: parabolic outer tails, cubic Hermite between inner extrema. */
export const wave = (pts: Pt[]): F => (x) => {
  const n = pts.length;
  for (let i = 1; i < n; i++) {
    const [a, b] = [pts[i - 1]!, pts[i]!];
    if (x < a[0] || x > b[0]) continue;
    const t = (x - a[0]) / (b[0] - a[0]);
    const d = b[1] - a[1];
    return i === 1 ? b[1] - d * (1 - t) ** 2 : i === n - 1 ? a[1] + d * t ** 2 : a[1] + d * (3 * t * t - 2 * t ** 3);
  }
  return NaN;
};

const s = (v: number) => `(${+v.toFixed(6)})`;

export const brokenCurves = (pts: Pt[], color: Tone = 1): Curve[] =>
  pts.slice(1).map((b, i) => {
    const a = pts[i]!;
    return { f: `${s(a[1])}+${s((b[1] - a[1]) / (b[0] - a[0]))}*(x-${s(a[0])})`, from: a[0], to: b[0], color };
  });

export const waveCurves = (pts: Pt[], color: Tone = 1): Curve[] =>
  pts.slice(1).map((b, i) => {
    const a = pts[i]!;
    const w = b[0] - a[0];
    const d = b[1] - a[1];
    const t = `((x-${s(a[0])})/${w})`;
    const f =
      i === 0
        ? `${s(b[1])}-${s(d)}*(1-${t})^2`
        : i === pts.length - 2
          ? `${s(a[1])}+${s(d)}*${t}^2`
          : `${s(a[1])}+${s(d)}*(3*${t}^2-2*${t}^3)`;
    return { f, from: a[0], to: b[0], color };
  });

/** Mountain trail wave: zeros at -4, 0, 4; max (-2, 4), min (2, -4); ends (-5, -5) and (5, 5). */
export const TRAIL: Pt[] = [[-5, -5], [-2, 4], [2, -4], [5, 5]];

/** Drone flight wave: zeros at -3, 1, 5; max (-1, 3), min (3, -3); ends (-4, -3.75) and (6, 3.75). */
export const DRONE: Pt[] = [[-4, -3.75], [-1, 3], [3, -3], [6, 3.75]];

/** Valley wave: zeros at -2, 2, 6; min (0, -2), max (4, 2); ends (-3, 2.5) and (7, -2.5). */
export const VALLEY: Pt[] = [[-3, 2.5], [0, -2], [4, 2], [7, -2.5]];

/** Touching wave: zero at -3, touches x-axis at (1, 0); max (-1, 4), min (1, 0); ends (-4, -5) and (4, 4.5). */
export const TOUCH_WAVE: Pt[] = [[-4, -5], [-1, 4], [1, 0], [4, 4.5]];
