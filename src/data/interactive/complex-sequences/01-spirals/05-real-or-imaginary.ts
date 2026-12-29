import { type GuideBehaviors } from '../../decode.ts';
import { terms } from '../_kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ t }) => terms([1.5, t], [1.15, 25], 4, { rays: [4], mark: [4] }),
  },
  read: {
    read1: ({ t }) => [r`$\arg a_4=${t}^\circ+75^\circ=${t + 75}^\circ$`],
  },
} satisfies GuideBehaviors;
