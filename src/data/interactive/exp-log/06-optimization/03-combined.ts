import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { dot, fn, n2 } from '../marks';
import type { Mark } from '../../types';
const r = String.raw;
const f = (x: number) => Math.exp(-x / 2);
const S = (t: number) => ((t + 2) ** 2 * f(t)) / 4;
const tri = (t: number): Mark[] => [
  { m: 'poly', pts: [[0, 0], [t + 2, 0], [0, ((t + 2) * f(t)) / 2]], close: true, fill: true, color: 'c' },
  fn(f), fn((x) => (-f(t) / 2) * (x - t - 2), 'b', { dash: true }), dot(t, f(t), 'P'),
];

export default {
  curve: {
    curve1: curveOf(tri(1)[1]),
    curve2: curveOf(tri(1)[2]),
  },
  draw: {
    draw1: ({ t }) => tri(t),
  },
  read: {
    read1: ({ t }) => [r`בסיס: $${n2(t + 2)}$, $\;$גובה: $${n2(((t + 2) * f(t)) / 2)}$`, r`$S\approx${n2(S(t))}$`],
  },
} satisfies GuideBehaviors;
