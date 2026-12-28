import { type GuideBehaviors } from '../../decode.ts';
import { at, deg, terms, turn } from '../_kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ t }) => [{ m: 'ring', at: [0, 0], r: 2, dash: true }, ...terms([2, 0], [1, t], 11, { labels: [1, 2], pathColor: 'a', mark: [1] })],
    draw2: ({ t }) => [{ m: 'seg', a: [0, 0], b: at([2.9, 30]), color: 'c', dash: true }, ...terms([1.1, 30], [1.2, t], 5, { labels: [1, 5], mark: [5], rays: [5] })],
  },
  read: {
    read1: ({ t }) => [r`עשרה צעדים: $10\cdot${t}^\circ=${10 * t}^\circ$`],
    read2: ({ t }) => [r`מ־$a_1$ עד $a_5$: $\ 4\cdot${t}^\circ=${4 * t}^\circ$`],
  },
  format: {
    format1: deg,
  },
  predicate: {
    predicate2: ({ t }) => turn(4 * t) === 180,
  },
} satisfies GuideBehaviors;
