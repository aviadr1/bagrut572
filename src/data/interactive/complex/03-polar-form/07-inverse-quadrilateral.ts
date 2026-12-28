import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, cis, dot, line, vec } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ m, t }) => [{ m: 'ring', at: [0, 0], r: 1, dash: true }, ...vec(polar(2, 40), 'a', 'z'), { m: 'arrow', a: [0, 0], b: polar(m, t), color: 'b' }],
    draw2: ({ m, t }) => { const a = polar(m, t), b = polar(1 / m, -t); return [{ m: 'poly', pts: [a, b, [-a[0], -a[1]], [-b[0], -b[1]]], close: true, fill: true, color: 'a' }, line([-a[0], -a[1]], a), line([-b[0], -b[1]], b), dot(b, 'c', '1/z')]; },
  },
  read: {
    read1: ({ m, t }) => [`$p=${cis(m, t)}$`],
    read2: ({ m, t }) => [r`זווית בין האלכסונים: $${2 * t}^\circ$`, r`אורכי האלכסונים: $${2 * m}$ ו־$${Math.round(200 / m) / 100}$`],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
