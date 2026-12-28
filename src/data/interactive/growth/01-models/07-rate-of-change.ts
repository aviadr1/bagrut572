import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f = (t: number) => 50 * 3 ** (t / 4), k = Math.log(3) / 4;
const h = (t: number) => 300 * 1.4 ** t;

export default {
  curve: {
    curve1: (t) => 1000 * 2 ** t,
    curve2: h,
  },
  draw: {
    draw1: ({ t }): Mark[] => [
          { m: 'fn', f, from: 0, to: 7, color: 'a' }, { m: 'seg', a: [t - 1.5, f(t) * (1 - 1.5 * k)], b: [t + 1.5, f(t) * (1 + 1.5 * k)], color: 'c', width: 3 },
          { m: 'seg', a: [t, 0], b: [t, f(t)], color: 'muted', dash: true }, { m: 'dot', at: [t, f(t)], color: 'b', r: 6 },
        ],
  },
  read: {
    read1: ({ t }) => [r`$f(${t})\approx${f(t).toFixed(1)}$`, r`$f'(${t})\approx${(f(t) * k).toFixed(1)}$`],
  },
} satisfies GuideBehaviors;
