import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const data: Mark[] = [[0, 3], [1, 6], [2, 12], [3, 24]].map(([x, y]) => ({ m: 'dot', at: [x, y], color: 'b', r: 6 }));

export default {
  curve: {
    curve1: (t) => 1000 + 1000 * t,
    curve2: (t) => 2 ** t,
  },
  draw: {
    draw1: ({ a, q }) => [{ m: 'fn', f: (t) => a * q ** t, from: 0, to: 3.5, color: 'a' }, ...data, { m: 'dot', at: [0, a], color: 'a', r: 4 }],
  },
  read: {
    read1: ({ a, q }) => [r`$f(t)=${a}\cdot${q}^t$`],
  },
} satisfies GuideBehaviors;
