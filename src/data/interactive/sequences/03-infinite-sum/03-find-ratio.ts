import { type GuideBehaviors } from '../../decode.ts';
import { bars, f, line, terms } from '../draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ q }) => [...bars(terms(25 * (1 - q), q, 6), (i) => (i === 2 ? 'a' : 'muted'), (i) => (i < 3 ? `a_${i}` : undefined)), ...line(4, 6.6, '')],
  },
  read: {
    read1: ({ q }) => [r`$a_1=25(1-q)=${f(25 * (1 - q))}$, $\quad a_2=${f(25 * (1 - q) * q)}$`],
  },
} satisfies GuideBehaviors;
