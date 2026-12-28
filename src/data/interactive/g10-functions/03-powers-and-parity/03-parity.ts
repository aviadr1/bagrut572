import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;

export default {
  draw: {
    draw1: ({ a }): Mark[] => [{ m: 'fn', f: (x) => x ** 3 + a * x * x - 2 * x, color: 'a' }, { m: 'seg', a: [-1, a + 1], b: [1, a - 1], color: 'muted', dash: true }, { m: 'dot', at: [1, a - 1], color: 'b' }, { m: 'dot', at: [-1, a + 1], color: 'c' }],
  },
  read: {
    read1: ({ a }) => [r`$f(1)=${a - 1}$, $\;f(-1)=${a + 1}$`],
  },
  predicate: {
    predicate1: ({ a }) => Math.abs(a) === 1,
  },
  curve: {
    curve1: (x) => x * x - 2,
    curve2: (x) => x ** 3 - 2 * x,
    curve3: (x) => x + 1,
  },
} satisfies GuideBehaviors;
