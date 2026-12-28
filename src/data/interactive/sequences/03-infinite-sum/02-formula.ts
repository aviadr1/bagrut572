import { type GuideBehaviors } from '../../decode.ts';
import { bars, f, line } from '../draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ n }) => [...bars(Array.from({ length: n }, (_, i) => 12 * (1 - 0.5 ** (i + 1))), (i) => (i === n ? 'a' : 'muted')), ...line(12, 10.6, '12')],
  },
  read: {
    read1: ({ n }) => [r`$S_{${n}}\approx${f(12 * (1 - 0.5 ** n))}$, $\quad 12-S_{${n}}\approx${f(12 * 0.5 ** n)}$`],
  },
} satisfies GuideBehaviors;
