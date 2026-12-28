import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, line, n2 } from '../marks';
const r = String.raw;
const f = (x: number) => 2 * x * x * Math.exp(-x), d = (x: number) => 2 * x * Math.exp(-x) * (2 - x);

export default {
  draw: {
    draw1: ({ x }) => [fn(f), line(d(x), x, f(x)), dot(x, f(x))],
  },
  read: {
    read1: ({ x }) => [r`השיפוע: $f'(${x})\approx${n2(d(x))}$`],
  },
} satisfies GuideBehaviors;
