import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, dot } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ a, b }) => [{ m: 'poly', pts: [[a, b], [a, -b], [-a, -b], [-a, b]], close: true, fill: true, color: 'a' }, dot([a, -b], 'a', '\\bar{z}'), dot([-a, -b], 'a', '−z'), dot([-a, b], 'a', '−\\bar{z}')],
    draw2: ({ t }) => [{ m: 'ring', at: [0, 0], r: 3, dash: true }, { m: 'poly', pts: [[0, 0], polar(3, t), polar(3, -t)], close: true, fill: true, color: 'a' }, dot(polar(3, -t), 'a', '\\bar{z}')],
  },
  read: {
    read1: ({ a, b }) => [r`צלעות: $${2 * Math.abs(a)}$ ו־$${2 * Math.abs(b)}$`],
    read2: ({ t }) => [r`שוקיים: $3$, $\quad$ המרחק בין $z$ ל־$\overline z$: $${Math.round(600 * Math.sin((t * Math.PI) / 180)) / 100}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => a !== 0 && Math.abs(a) === Math.abs(b),
    predicate2: ({ a, b }) => a === 0 || b === 0,
    predicate3: ({ a, b }) => Math.abs(a) > Math.abs(b),
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
