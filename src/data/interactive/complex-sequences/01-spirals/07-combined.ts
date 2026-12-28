import { type GuideBehaviors } from '../../decode.ts';
import { terms } from '../_kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ m }) => terms([2, 120], [2, 30 + 90 * m], 2, { rays: [1, 2], path: false, mark: [2] }),
  },
  read: {
    read1: ({ m }) => [r`$q=2\,\text{cis}\,${30 + 90 * m}^\circ$`],
  },
} satisfies GuideBehaviors;
