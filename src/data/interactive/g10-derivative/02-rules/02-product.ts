import { type GuideBehaviors } from '../../decode.ts';
import type { Mark, XY } from '../../types';
import { n2, word } from '../marks';
const r = String.raw;
const box = (x: number, y: number, w: number, h: number): XY[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const rect = (pts: XY[], color: 'a' | 'b' | 'c'): Mark => ({ m: 'poly', pts, close: true, fill: true, color });

export default {
  draw: {
    draw1: ({ w, v }) => [rect(box(0, 0, 3, 5), 'a'), ...(w ? [rect(box(3, 0, w * 0.3, 5), 'c')] : []), ...(v ? [rect(box(0, 5, 3, v * 0.3), 'b')] : []), word(1.5, -0.7, '3'), word(-0.6, 2.4, '5')],
  },
  read: {
    read1: ({ w, v }) => [r`הרצועה מימין: $${n2(w)}\cdot5=${n2(5 * w)}$`, r`הרצועה למעלה: $3\cdot${n2(v)}=${n2(3 * v)}$`],
  },
  predicate: {
    predicate1: ({ w, v }) => 5 * w + 3 * v === 19,
    predicate2: ({ w, v }) => w * v === 6,
    predicate3: ({ w, v }) => 5 * w + 3 * v > 19,
  },
} satisfies GuideBehaviors;
