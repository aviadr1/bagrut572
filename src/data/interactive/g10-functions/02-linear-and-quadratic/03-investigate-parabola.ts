import { type GuideBehaviors } from '../../decode.ts';
import { type State } from '../../types';
const r = String.raw;
const f = (s: State) => (x: number) => s.a! * (x + 3) * (x - 1);

export default {
  draw: {
    draw1: (s) => [{ m: 'fn', f: f(s), color: 'a' }, { m: 'dot', at: [-3, 0], color: 'c' }, { m: 'dot', at: [1, 0], color: 'c' }, { m: 'ring', at: [0, 6], r: 0.3, color: 'd' }, { m: 'dot', at: [0, f(s)(0)], color: 'b' }],
  },
  read: {
    read1: (s) => [r`$a=${s.a}$, $\;f(0)=${f(s)(0)}$`],
  },
  predicate: {
    predicate1: (s) => s.a === -2,
    predicate2: (s) => s.a === 2,
    predicate3: (s) => s.a === 0,
    predicate4: (s) => s.a! > 0,
  },
  curve: {
    curve1: (x) => -((x - 2) ** 2) - 3,
  },
} satisfies GuideBehaviors;
