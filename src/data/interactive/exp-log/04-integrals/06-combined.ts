import { type GuideBehaviors } from '../../decode.ts';
import { fn, n2 } from '../marks';
const r = String.raw;
const h = (x: number) => (x > 0 ? 4 / x : NaN);

export default {
  draw: {
    draw1: ({ t }) => [{ m: 'area', f: h, a: 1, b: 3, color: 'c' }, { m: 'area', f: h, a: 3, b: t, color: 'b' }, fn(h)],
  },
  read: {
    read1: ({ t }) => [r`שמאלי: $${n2(4 * Math.log(3))}$, $\;$ימני: $${n2(4 * Math.log(t / 3))}$`],
  },
  curve: {
    curve1: (x) => 3 / x,
    curve2: (x) => (x < 0 ? 3 / x : NaN),
    curve3: (x) => (4 * x) / (x * x + 1),
  },
} satisfies GuideBehaviors;
