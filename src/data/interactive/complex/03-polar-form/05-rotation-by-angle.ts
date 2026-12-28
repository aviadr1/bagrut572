import { type GuideBehaviors } from '../../decode.ts';
import { polar, type XY } from '../../types';
import { deg, arrow, dot } from '../kit';
const B: XY = polar(3, 20), c: XY = [1, 1];

export default {
  draw: {
    draw1: ({ m, t }) => [{ m: 'poly', pts: [[0, 0], B, polar(m, t)], close: true, fill: true, color: 'a' }, dot(B, 'a', 'B')],
    draw2: ({ t }) => { const at = (d: number): XY => { const p = polar(2, d); return [c[0] + p[0], c[1] + p[1]]; }; return [{ m: 'ring', at: c, r: 2, dash: true }, dot(c, 'fg', 'c'), arrow(c, at(30), 'muted', true), dot(at(30), 'muted'), arrow(c, at(t), 'b')]; },
  },
  format: {
    format1: deg,
  },
  predicate: {
    predicate1: ({ m, t }) => m === 3 && (t === 80 || t === 320),
    predicate2: ({ m, t }) => m !== 3 && (t === 80 || t === 320),
    predicate3: ({ m, t }) => m === 3 && (t === 110 || t === 290),
  },
} satisfies GuideBehaviors;
