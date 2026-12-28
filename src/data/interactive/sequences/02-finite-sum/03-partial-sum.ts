import { type GuideBehaviors } from '../../decode.ts';
import { bars, terms } from '../draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ k }) => bars(terms(1, 2, 8), (i) => (i >= k && i < k + 3 ? 'b' : 'muted'), (i) => (i >= k && i < k + 3 ? String(2 ** (i - 1)) : undefined)),
  },
  read: {
    read1: ({ k }) => [r`$a_{${k}}+a_{${k + 1}}+a_{${k + 2}}=${2 ** (k - 1)}+${2 ** k}+${2 ** (k + 1)}$`],
  },
} satisfies GuideBehaviors;
