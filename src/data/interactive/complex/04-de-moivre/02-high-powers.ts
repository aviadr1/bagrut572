import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { arrow, circle, dot } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ k }) => [circle(), arrow([0, 0], polar(1, 30), 'b'), dot(polar(1, 30), 'b', `${1110 - 360 * k}°`)],
  },
  read: {
    read1: ({ k }) => [r`$1110^\circ-360^\circ\cdot${k}=${1110 - 360 * k}^\circ$`],
  },
} satisfies GuideBehaviors;
