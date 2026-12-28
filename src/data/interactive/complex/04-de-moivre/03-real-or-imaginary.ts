import { type GuideBehaviors } from '../../decode.ts';
import { circle, powers } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ n }) => [circle(), ...powers(1, 36, n)],
  },
  read: {
    read1: ({ n }) => [r`$36^\circ\cdot${n}=${36 * n}^\circ$`],
  },
} satisfies GuideBehaviors;
