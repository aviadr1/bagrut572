import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, line } from '../marks';
const r = String.raw;

export default {
  draw: {
    draw1: ({ x }) => [fn((u) => (u > 0 ? Math.log(u) : NaN)), line(1 / x, x, Math.log(x)), dot(x, Math.log(x))],
  },
  read: {
    read1: ({ x }) => [r`השיפוע ב־$x=${x}$: $${(1 / x).toFixed(2)}$`],
  },
  curve: {
    curve1: (x) => (x > 0 ? Math.log(x) : NaN),
    curve2: (x) => (x > 0 ? Math.log(6 * x) : NaN),
  },
} satisfies GuideBehaviors;
