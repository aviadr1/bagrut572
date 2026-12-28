import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f = (t: number) => 60 * 0.9 ** t, g = (t: number) => 20 * 1.15 ** t;

export default {
  curve: {
    curve1: (t) => 1000 * 1.02 ** t,
    curve2: (t) => 100 * 1.2 ** t,
  },
  draw: {
    draw1: ({ t }): Mark[] => [
          { m: 'fn', f, from: 0, to: 10, color: 'a' }, { m: 'fn', f: g, from: 0, to: 9.1, color: 'b' }, { m: 'seg', a: [t, f(t)], b: [t, g(t)], color: 'c', width: 3 },
          { m: 'dot', at: [t, f(t)], color: 'a', r: 6 }, { m: 'dot', at: [t, g(t)], color: 'b', r: 6 }, { m: 'text', at: [0.7, 63], text: 'f', color: 'a' }, { m: 'text', at: [0.7, 15], text: 'g', color: 'b' },
        ],
  },
  read: {
    read1: ({ t }) => [r`$f\approx${f(t).toFixed(1)},\quad g\approx${g(t).toFixed(1)}$`, r`$f:g\approx${(f(t) / g(t)).toFixed(2)}$`],
  },
} satisfies GuideBehaviors;
