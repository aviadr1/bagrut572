import { type GuideBehaviors } from '../../decode.ts';
import { deg, terms } from '../_kit';
export default {
  draw: {
    draw1: ({ p, t }) => [{ m: 'ring', at: [0, 0], r: 1, dash: true }, ...terms([1.3, 30], [p, t], 9, { labels: [], color: 'muted' }), ...terms([1, 30], [1, t], 18, { labels: [], color: 'b', path: false })],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
