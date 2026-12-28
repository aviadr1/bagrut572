import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, arrow, circle, dot, line } from '../kit';
const r = String.raw;
const two = (v: number) => Math.round(v * 100) / 100 || 0;

export default {
  draw: {
    draw1: ({ t }) => { const p = polar(1, t), q = polar(1, -t), s: [number, number] = [2 * p[0], 0]; return [circle(), arrow([0, 0], q, 'a'), dot(q, 'a', '1/z'), line(p, s), line(q, s), dot(s, 'c')]; },
  },
  read: {
    read1: ({ t }) => [r`$z+\frac1z=${two(2 * Math.cos((t * Math.PI) / 180))}$`],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
