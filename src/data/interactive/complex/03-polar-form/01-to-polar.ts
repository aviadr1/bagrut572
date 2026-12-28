import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, arrow, dot } from '../kit';
export default {
  draw: {
    draw1: ({ t }) => [arrow([0, 0], polar(3.3, t), 'b'), dot([-2, 2], 'a', 'z'), ...(t ? [{ m: 'arc' as const, at: [0, 0] as [number, number], rpx: 26, from: 0, to: t }] : [])],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
