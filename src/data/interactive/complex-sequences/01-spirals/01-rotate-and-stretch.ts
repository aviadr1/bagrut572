import { type GuideBehaviors } from '../../decode.ts';
import { at, deg, nice, terms } from '../_kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ p, t }) => [{ m: 'ring', at: at([3, 45]), r: 0.35, color: 'c' }, ...terms([2, 0], [p, t], 2, { rays: [1, 2], path: false, mark: [2] })],
    draw2: ({ x, y }) => [{ m: 'ring', at: [0, 0], r: 1, dash: true }, ...terms([2, 0], [Math.hypot(x, y), (Math.atan2(y, x) * 180) / Math.PI], 7, { labels: [1, 2, 3] })],
  },
  read: {
    read1: ({ p, t }) => [r`$|a_2|=${nice(2 * p)}$, $\quad\arg a_2=${t}^\circ$`],
    read2: ({ x, y }) => [r`$|q|\approx${nice(Math.hypot(x, y))}$`],
  },
  format: {
    format1: deg,
  },
  predicate: {
    predicate1: ({ x, y }) => Math.hypot(x, y) < 1,
  },
} satisfies GuideBehaviors;
