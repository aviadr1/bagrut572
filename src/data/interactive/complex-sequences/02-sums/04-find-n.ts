import { type GuideBehaviors } from '../../decode.ts';
import { at, terms } from '../_kit';
const r = String.raw;
const R6 = 1.2 ** 5;

export default {
  draw: {
    draw1: ({ n }) => [
          { m: 'ring', at: [0, 0], r: R6, color: 'c', dash: true },
          { m: 'dot', at: at([R6, 225]), hollow: true, r: 9, color: 'c' }, { m: 'text', at: at([R6 + 0.55, 225]), text: 'P' },
          { m: 'dot', at: at([R6, 45]), hollow: true, r: 9, color: 'c' }, { m: 'text', at: at([R6 + 0.55, 45]), text: 'Q' },
          ...terms([1, 0], [1.2, 45], n, { labels: [], mark: [n], rays: [n] }),
        ],
  },
  read: {
    read1: ({ n }) => [r`$|a_${n}|=1.2^{${n - 1}}$, $\quad\arg a_${n}=${45 * (n - 1)}^\circ$`],
  },
} satisfies GuideBehaviors;
