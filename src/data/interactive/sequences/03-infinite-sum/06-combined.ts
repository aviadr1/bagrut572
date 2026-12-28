import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const square = (s: number, color: 'a' | 'b'): Mark => ({ m: 'poly', pts: [[-s, -s], [s, -s], [s, s], [-s, s]], close: true, color, fill: true });
function f2(v: number) { return String(Math.round(v * 100) / 100); }

export default {
  draw: {
    draw1: ({ k }) => [square(1, 'a'), square(k, 'b')],
  },
  read: {
    read1: ({ k }) => [r`יחס הצלעות: $${f2(k)}$`],
  },
} satisfies GuideBehaviors;
