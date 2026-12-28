import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { circle, line, powers } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ n }) => [circle(), line([0, 0], polar(3.3, 200)), ...powers(1.15, 40, n)],
  },
  read: {
    read1: ({ n }) => [r`$|z^{${n}}|=${Math.round(1.15 ** n * 100) / 100}$`],
  },
} satisfies GuideBehaviors;
