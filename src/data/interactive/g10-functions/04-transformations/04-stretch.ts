import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f = (x: number) => (x ** 3 - 12 * x) / 16;

export default {
  draw: {
    draw1: ({ a }): Mark[] => [{ m: 'fn', f, color: 'muted' }, { m: 'fn', f: (x) => a! * f(x), color: 'a' }, { m: 'dot', at: [-2, -3], color: 'b' }, { m: 'dot', at: [-2, a!], color: 'a' }, { m: 'dot', at: [0, 0], color: 'fg' }],
  },
  read: {
    read1: ({ a }) => [r`$a=${a}$`, r`ב־$x=-2$ הגובה $${a}\cdot1=${a}$`],
  },
} satisfies GuideBehaviors;
