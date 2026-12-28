import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, n2 } from '../marks';
const r = String.raw;
const d = (x: number) => (x + 3) * (1 - x);

export default {
  draw: {
    draw1: ({ x }) => [fn(d, 'b'), dot(-3, 0), dot(1, 0), dot(x, d(x), undefined, 'c')],
  },
  read: {
    read1: ({ x }) => [r`$f'(${n2(x)})=${n2(d(x))}$`],
  },
  predicate: {
    predicate1: ({ x }) => d(x) === 0,
    predicate2: ({ x }) => d(x) < 0,
  },
  curve: {
    curve1: d,
  },
} satisfies GuideBehaviors;
