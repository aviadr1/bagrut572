import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
import { r } from '../scene';
const A: XY = [0, 0], B: XY = [6, 0], C: XY = [1.6, 5];
const to = (p: XY, q: XY, k: number): XY => [p[0] + k * (q[0] - p[0]), p[1] + k * (q[1] - p[1])];
const D = to(A, B, 0.75), E = to(A, C, 0.5);
const tri = (): Mark[] => [
  { m: 'poly', pts: [A, B, C], close: true, color: 'muted' }, { m: 'seg', a: B, b: E, color: 'a', width: 2.6 }, { m: 'seg', a: C, b: D, color: 'c', width: 2.6 },
  { m: 'text', at: [-0.3, -0.4], text: 'A' }, { m: 'text', at: [6.3, -0.4], text: 'B' }, { m: 'text', at: [1.6, 5.2], text: 'C' }, { m: 'text', at: [4.5, -0.6], text: 'D' }, { m: 'text', at: [0.4, 2.6], text: 'E' },
];
const f2 = (x: number) => String(Math.round(x * 100) / 100);

export default {
  draw: {
    draw1: ({ t, s }) => [...tri(), { m: 'dot', at: to(B, E, t), color: 'a', r: 7 }, { m: 'dot', at: to(C, D, s), color: 'c', r: 7 }],
  },
  read: {
    read1: ({ t, s }) => [r`ראשון: $@AP=${f2(1 - t)}~u+${f2(t / 2)}~v$`, r`שני: $@AP=${f2(0.75 * s)}~u+${f2(1 - s)}~v$`],
  },
  predicate: {
    predicate1: ({ t, s }) => t === s,
  },
} satisfies GuideBehaviors;
