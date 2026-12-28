import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, n2 } from '../marks';
const r = String.raw;
const hill = (x: number) => 0.5625 * x * (4 - x);

export default {
  curve: {
    curve1: hill,
    curve2: (x) => (x <= 2 ? 9 - 1.25 * (x - 2) ** 2 : 9 - 0.375 * (x - 2) ** 2),
  },
  draw: {
    draw1: ({ c }) => [fn((x) => (x > 0 ? 2 * Math.log(x) + c : NaN)), dot(1, -1, 'P')],
  },
  read: {
    read1: ({ c }) => [r`$f(1)=2\ln1${c < 0 ? '-' : '+'}${Math.abs(c)}=${n2(c)}$`],
  },
} satisfies GuideBehaviors;
