import { type GuideBehaviors } from '../../decode.ts';
import { bars, f, line, terms } from '../draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ q }) => [...line(9, 3.6, '9', 0.75), ...bars(terms(4, q, 3), (i) => (i === 3 ? 'a' : 'muted'), (i) => `a_${i}`)],
  },
  read: {
    read1: ({ q }) => [r`$4,\ ${f(4 * q)},\ ${f(4 * q * q)}$`],
  },
} satisfies GuideBehaviors;
