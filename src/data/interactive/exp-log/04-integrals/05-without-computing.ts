import { type GuideBehaviors } from '../../decode.ts';
import { fn, n2 } from '../marks';
const r = String.raw;
const odd = (x: number) => x * Math.exp(x * x);
const bell = (x: number) => Math.exp(-x * x);

export default {
  curve: {
    curve1: odd,
    curve2: (x) => x - 0.5,
  },
  draw: {
    draw1: ({ h }) => [{ m: 'poly', pts: [[-1, 0], [1, 0], [1, h], [-1, h]], close: true, fill: true, color: 'c' }, fn(bell)],
  },
  read: {
    read1: ({ h }) => [r`שטח המלבן: $2\cdot${n2(h)}=${n2(2 * h)}$`],
  },
  predicate: {
    predicate1: ({ h }) => Math.abs(h - 0.3) < 0.01,
  },
} satisfies GuideBehaviors;
