import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, flat, n2 } from '../marks';
const r = String.raw;
const f = (x: number) => x ** 3 - 3 * x;

export default {
  draw: {
    draw1: ({ k }) => [fn(f), flat(k, [-2.6, 2.6], 'c'), dot(-1, 2, undefined, 'a'), dot(1, -2, undefined, 'a')],
  },
  read: {
    read1: ({ k }) => [r`המשוואה: $x^3-3x=${n2(k)}$`],
  },
  predicate: {
    predicate1: ({ k }) => Math.abs(k) === 2,
    predicate2: ({ k }) => Math.abs(k) < 2,
  },
} satisfies GuideBehaviors;
