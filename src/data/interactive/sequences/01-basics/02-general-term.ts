import { type GuideBehaviors } from '../../decode.ts';
import { bars, line, terms } from '../draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ n }) => [...bars(terms(2, 3, n), (i) => (i === n ? 'a' : 'muted')), ...line(1000, 8.8, '')],
  },
  read: {
    read1: ({ n }) => [r`$a_{${n}}=2\cdot3^{${n - 1}}=${2 * 3 ** (n - 1)}$`],
  },
} satisfies GuideBehaviors;
