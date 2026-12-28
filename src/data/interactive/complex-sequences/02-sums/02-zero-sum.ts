import { type GuideBehaviors } from '../../decode.ts';
import { deg, walk } from '../_kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ t }) => walk([1, 0], [1, t], 8),
  },
  read: {
    read1: ({ t }) => [r`$\arg q^8=8\cdot${t}^\circ=${8 * t}^\circ$`],
  },
  format: {
    format1: deg,
  },
  predicate: {
    predicate1: ({ t }) => t > 0 && t % 45 === 0,
  },
} satisfies GuideBehaviors;
