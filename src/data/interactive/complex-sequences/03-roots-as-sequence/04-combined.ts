import { type GuideBehaviors } from '../../decode.ts';
import { at, terms } from '../_kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ n }) => [{ m: 'dot', at: at([2, 120]), hollow: true, r: 10, color: 'c' }, ...terms([2, 0], [1, 360 / n], n + 1, { labels: [1, 2, 3, 4], mark: [4], pathColor: 'a' })],
  },
  read: {
    read1: ({ n }) => [r`שלושה צעדים: $3\cdot\dfrac{360^\circ}{${n}}${1080 % n ? '\\approx' : '='}${Number((1080 / n).toFixed(1))}^\circ$`],
  },
} satisfies GuideBehaviors;
