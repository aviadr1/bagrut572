import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, line, n2 } from '../marks';
const r = String.raw;
const f = (x: number) => x ** 3 / 3 + x * x - 3 * x, d = (x: number) => x * x + 2 * x - 3;

export default {
  draw: {
    draw1: ({ x }) => [fn(f), line(d(x), x, f(x)), dot(x, f(x), undefined, 'c')],
  },
  read: {
    read1: ({ x }) => [r`השיפוע: $f'(${n2(x)})=${n2(d(x))}$`],
  },
  predicate: {
    predicate1: ({ x }) => d(x) > 0,
    predicate2: ({ x }) => d(x) === 0,
  },
  curve: {
    curve1: (x) => x - x * x / 2,
    curve2: (x) => x + x * x / 2,
    curve3: (x) => x - x ** 3 / 3,
  },
} satisfies GuideBehaviors;
