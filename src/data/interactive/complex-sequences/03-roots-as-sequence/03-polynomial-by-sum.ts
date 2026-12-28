import { type GuideBehaviors } from '../../decode.ts';
import { at, deg } from '../_kit';
export default {
  draw: {
    draw1: ({ t }) => [{ m: 'ring', at: [0, 0], r: 3, dash: true }, ...[0, 90, 180, 270].map((d) => ({ m: 'dot' as const, at: at([3, d]), color: 'a' as const, r: 6 })), { m: 'dot', at: at([3, t]), hollow: true, r: 12, color: 'b' }],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
