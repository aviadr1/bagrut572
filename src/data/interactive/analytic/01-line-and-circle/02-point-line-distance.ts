import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const two = (v: number) => String(Math.round(v * 100) / 100);
const on = (t: number): XY => [t, 3 - (4 * t) / 3];

export default {
  draw: {
    draw1: ({ t }) => [{ m: 'fn', f: (x) => 3 - (4 * x) / 3, color: 'a' }, { m: 'seg', a: [4, 6], b: on(t), color: 'b', width: 3 }, { m: 'dot', at: [4, 6], label: 'P' }],
    draw2: ({ c }) => [{ m: 'ring', at: [1, 3], r: 2, dash: true, color: 'muted' }, { m: 'fn', f: (x) => (4 * x + c) / 3, color: 'a' }, { m: 'dot', at: [1, 3], label: 'M' }],
  },
  read: {
    read1: ({ t }) => [r`$PH=${two(Math.hypot(4 - t, 6 - on(t)[1]))}$`],
    read2: ({ c }) => [r`$4\cdot1-3\cdot3+c=${c - 5}$`],
  },
  position: {
    position1: ({ t }) => on(t)[1],
  },
  predicate: {
    predicate1: ({ t }) => Math.abs(t) <= 1,
  },
  curve: {
    curve1: (x) => 3 - (4 * x) / 3,
  },
} satisfies GuideBehaviors;
