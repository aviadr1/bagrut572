import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const one = (t: number) => 30 * 2 ** (t / 4);

export default {
  draw: {
    draw1: ({ a, q }): Mark[] => [
          { m: 'seg', a: [8, 0], b: [8, 165], color: 'muted', dash: true }, { m: 'seg', a: [0, 30], b: [16, 30], color: 'muted', dash: true },
          { m: 'fn', f: one, from: 0, to: 8, color: 'a' }, { m: 'dot', at: [0, 30], color: 'a' }, { m: 'dot', at: [8, 120], color: 'a', r: 6 },
          { m: 'fn', f: (t) => a * q ** (t - 8), from: 8, to: 16, color: 'b' }, { m: 'dot', at: [8, a], color: 'b', r: 5 },
        ],
  },
  read: {
    read1: ({ a, q }) => [r`$g(s)=${a}\cdot${q}^s$`, r`$g(1)\approx${(a * q).toFixed(1)}$`],
  },
} satisfies GuideBehaviors;
