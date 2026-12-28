import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;

export default {
  curve: {
    curve1: (t) => 100 * 3 ** ((t - 1) / 2),
  },
  draw: {
    draw1: ({ a, q }): Mark[] => [{ m: 'fn', f: (t) => a * q ** t, from: 0, to: 5, color: 'a' }, { m: 'dot', at: [0, a], color: 'a', r: 4 }, { m: 'dot', at: [2, 45], color: 'b', r: 6 }, { m: 'dot', at: [4, 101.25], color: 'b', r: 6 }],
  },
  read: {
    read1: ({ a, q }) => [r`$f(2)\approx${(a * q  **2).toFixed(1)},\quad f(4)\approx${(a * q**  4).toFixed(1)}$`],
  },
  predicate: {
    predicate1: ({ a, q }) => Math.abs(a * q * q - 45) < 2.5,
    predicate2: ({ a, q }) => Math.abs(a * q ** 4 - 101.25) < 5,
    predicate3: ({ a, q }) => a * q * q > 45,
    predicate4: ({ a, q }) => a * q * q < 45,
  },
} satisfies GuideBehaviors;
