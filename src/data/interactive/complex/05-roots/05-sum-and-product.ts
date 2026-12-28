import { type GuideBehaviors } from '../../decode.ts';
import { circle, ngon } from '../kit';
export default {
  draw: {
    draw1: ({ a, b }) => [circle(1, 'muted', [a, b]), ...ngon(3, 1, 0, 'a', [a, b], true)],
  },
} satisfies GuideBehaviors;
