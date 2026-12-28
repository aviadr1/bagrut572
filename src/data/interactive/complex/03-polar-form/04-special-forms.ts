import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, dot } from '../kit';
export default {
  draw: {
    draw1: ({ t }) => [{ m: 'ring', at: [0, 0], r: 1, dash: true }, dot(polar(1, 35), 'muted', '35°'), dot(polar(1, 215), 'c', '−cis35°'), { m: 'arrow', a: [0, 0], b: polar(1, t), color: 'b' }],
    draw2: ({ t }) => [{ m: 'ring', at: [0, 0], r: 1, dash: true }, { m: 'seg', a: [-1.2, -1.2], b: [1.2, 1.2], color: 'muted', dash: true }, dot(polar(1, 15), 'muted', '15°'), dot([Math.sin(Math.PI / 12), Math.cos(Math.PI / 12)], 'c'), { m: 'arrow', a: [0, 0], b: polar(1, t), color: 'b' }],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
