import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
import { r } from '../scene';
const A: XY = [0, 0], B: XY = [10, 0], C: XY = [3, 5.196];
const tri = (t: number): Mark[] => [
  { m: 'poly', pts: [A, B, C], close: true, color: 'muted' }, { m: 'seg', a: C, b: [10 * t, 0], color: 'b', width: 3 },
  { m: 'arrow', a: A, b: B, color: 'a', width: 2.5 }, { m: 'arrow', a: A, b: C, color: 'c', width: 2.5 },
  { m: 'text', at: [-0.5, -0.4], text: 'A' }, { m: 'text', at: [10.4, -0.4], text: 'B' }, { m: 'text', at: [3, 5.6], text: 'C' },
];

export default {
  draw: {
    draw1: ({ t }) => tri(t),
  },
  read: {
    read1: ({ t }) => [r`$CH\approx${Math.round(100 * Math.hypot(10 * t - 3, 5.19615)) / 100}$, $\quad@CH\cdot@AB=${Math.round(100 * t - 30) + 0}$`],
  },
  position: {
    position1: ({ t }) => 10 * t,
  },
  set: {
    set1: (x) => ({ t: x / 10 }),
  },
} satisfies GuideBehaviors;
