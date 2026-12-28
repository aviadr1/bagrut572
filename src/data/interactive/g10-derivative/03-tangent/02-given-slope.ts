import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, line, n2 } from '../marks';
const r = String.raw;
const f = (x: number) => x ** 3 - 3 * x, d = (x: number) => 3 * x * x - 3;

export default {
  draw: {
    draw1: ({ x }) => [fn(f), line(d(x), x, f(x)), dot(x, f(x), undefined, 'c')],
  },
  read: {
    read1: ({ x }) => [r`הגובה $${n2(f(x))}$`, r`השיפוע $${n2(d(x))}$`],
  },
  predicate: {
    predicate1: ({ x }) => Math.abs(d(x) - 9) < 1e-9,
    predicate2: ({ x }) => d(x) < 0,
    predicate3: ({ x }) => d(x) > 9,
  },
} satisfies GuideBehaviors;
