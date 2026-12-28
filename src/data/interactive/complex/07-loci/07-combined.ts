import { type GuideBehaviors } from '../../decode.ts';
import { circle, dot } from '../kit';
export default {
  draw: {
    draw1: ({ a, b, R }) => [circle(R, 'c', [a, b], false), dot([-1, 3], 'a'), dot([-3, 1], 'a'), dot([-1, -1], 'a')],
  },
} satisfies GuideBehaviors;
