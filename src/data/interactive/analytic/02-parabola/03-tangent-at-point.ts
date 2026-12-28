import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const par = (p: number, h: number): XY[] => Array.from({ length: 81 }, (_, i): XY => { const y = -h + (2 * h * i) / 80; return [(y * y) / (2 * p), y]; });
const line = (t: number) => (x: number) => (2 * (x - t)) / (2 - t);

export default {
  draw: {
    draw1: ({ t }) => [{ m: 'poly', pts: par(1, 6), color: 'a' }, { m: 'fn', f: line(t), color: 'b' }, { m: 'dot', at: [(t * t) / 2, -t], color: 'b', hollow: true }, { m: 'dot', at: [2, 2], label: 'P' }],
  },
  read: {
    read1: ({ t }) => [r`הישר פוגש את הפרבולה גם ב־$\left(${(t * t) / 2},\,${-t}\right)$`],
  },
  predicate: {
    predicate1: ({ t }) => Math.abs(t + 2) <= 0.5,
  },
} satisfies GuideBehaviors;
