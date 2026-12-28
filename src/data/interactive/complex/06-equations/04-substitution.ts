import { type GuideBehaviors } from '../../decode.ts';
import { deg, circle, ngon } from '../kit';
export default {
  draw: {
    draw1: ({ R, t }) => [circle(), ...ngon(3, 1, 0), circle(R), ...ngon(3, R, t, 'c')],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
