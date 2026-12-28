import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const amount = (t: number) => 500 * 0.84 ** t;

export default {
  curve: {
    curve1: (t) => 1 + 0.1 * t,
    curve2: (t) => 1.1 ** t,
  },
  draw: {
    draw1: ({ t }): Mark[] => [
          { m: 'seg', a: [0, 200], b: [12, 200], color: 'b', dash: true }, { m: 'text', at: [11.2, 232], text: '200', color: 'b' },
          { m: 'fn', f: amount, from: 0, to: 12, color: 'a' }, { m: 'seg', a: [t, 0], b: [t, amount(t)], color: 'c' }, { m: 'dot', at: [t, amount(t)], color: 'c', r: 7 },
        ],
  },
  read: {
    read1: ({ t }) => [r`$f(${t})=500\cdot0.84^{${t}}\approx${amount(t).toFixed(1)}$`],
  },
  predicate: {
    predicate1: ({ t }) => t === 5.2 || t === 5.3,
    predicate2: ({ t }) => t === 3.7 || t === 3.8,
  },
} satisfies GuideBehaviors;
