import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, vert } from '../marks';
const r = String.raw;
const f = (x: number) => (4 - x) * Math.exp(x / 2);

export default {
  draw: {
    draw1: ({ a }) => [vert(2, [-4, 9], 'c'), fn((x) => (a - x) * Math.exp(x / 2)), dot(a - 2, 2 * Math.exp((a - 2) / 2)), dot(a, 0, undefined, 'a')],
  },
  read: {
    read1: ({ a }) => [r`$f(x)=(${a}-x)e^{x/2}$`],
  },
  curve: {
    curve1: f,
  },
} satisfies GuideBehaviors;
