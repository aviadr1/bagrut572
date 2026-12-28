import { type GuideBehaviors } from '../../decode.ts';
import { at, deg } from '../_kit';
const g: [number, number] = [Math.sqrt(80), (Math.atan2(4, 8) * 180) / Math.PI];

export default {
  draw: {
    draw1: ({ p, t }) => [{ m: 'ring', at: [-2, -1], r: 0.7, color: 'c' }, { m: 'arrow', a: [0, 0], b: [8, 4], color: 'a' }, { m: 'text', at: [6.4, 5], text: 'a_1+a_2', color: 'a' }, { m: 'arrow', a: [0, 0], b: at([g[0] * p, g[1] + t]), color: 'b' }],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
