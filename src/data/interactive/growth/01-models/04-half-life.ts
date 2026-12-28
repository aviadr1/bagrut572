import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f = (t: number) => 90 * 0.5 ** (t / 4);

export default {
  draw: {
    draw1: ({ s, e }): Mark[] => [
          { m: 'fn', f, from: 0, to: 15, color: 'muted' },
          { m: 'seg', a: [s, 0], b: [s, f(s)], color: 'a' }, { m: 'seg', a: [e, 0], b: [e, f(e)], color: 'b' },
          { m: 'dot', at: [s, f(s)], color: 'a', r: 6 }, { m: 'dot', at: [e, f(e)], color: 'b', r: 6 },
          { m: 'text', at: [s + 0.6, f(s) + 6], text: 'A', color: 'a' }, { m: 'text', at: [e + 0.6, f(e) + 6], text: 'B', color: 'b' },
        ],
  },
  read: {
    read1: ({ s, e }) => [r`$f(${s})\approx${f(s).toFixed(1)},\quad f(${e})\approx${f(e).toFixed(1)}$`],
  },
  predicate: {
    predicate1: ({ s, e }) => s > 0 && e - s === 4,
    predicate2: ({ s, e }) => e <= s,
    predicate3: ({ s, e }) => e - s < 4,
    predicate4: ({ s, e }) => e - s > 4,
  },
} satisfies GuideBehaviors;
