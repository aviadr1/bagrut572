import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, circle, dot, line } from '../kit';
import type { XY } from '../../types';
const r = String.raw;
const on = (c: XY, R: number, t: number): XY => { const p = polar(R, t); return [c[0] + p[0], c[1] + p[1]]; };

export default {
  draw: {
    draw1: ({ t }) => [circle(2, 'a', [4, 4], false), dot([4, 4], 'a'), line([0, 0], on([4, 4], 2, t), 'b', false)],
    draw2: ({ t }) => { const p = on([0, 4], 2, t), L = 7 / Math.hypot(...p); return [circle(2, 'a', [0, 4], false), dot([0, 4], 'a'), line([0, 0], [p[0] * L, p[1] * L], 'b')]; },
  },
  read: {
    read1: ({ t }) => [r`$|z|=${Math.round(Math.hypot(...on([4, 4], 2, t)) * 100) / 100}$`],
    read2: ({ t }) => { const p = on([0, 4], 2, t); return [r`$\arg z=${Math.round((Math.atan2(p[1], p[0]) * 1800) / Math.PI) / 10}^\circ$`]; },
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
