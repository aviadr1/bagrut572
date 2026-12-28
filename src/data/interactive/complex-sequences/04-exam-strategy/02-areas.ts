import { type GuideBehaviors } from '../../decode.ts';
import { at, deg, nice, term } from '../_kit';
import type { Mark, XY } from '../../types';
const r = String.raw;
const O: XY = [0, 0];
const area = (p: number, t: number, k: number) => 0.5 * 4 * p * Math.sin((t * Math.PI) / 180) * p ** (2 * (k - 1));
const pair = (p: number, t: number): Mark[] => {
  const [A, B, C] = [1, 2, 3].map((n) => at(term([2, 0], [p, t], n)));
  return [{ m: 'poly', pts: [O, A, B], close: true, fill: true, color: 'a' }, { m: 'poly', pts: [O, B, C], close: true, fill: true, color: 'b' }, { m: 'dot', at: A, label: 'a_1' }, { m: 'dot', at: B, label: 'a_2' }, { m: 'dot', at: C, label: 'a_3', color: 'b' }];
};

export default {
  draw: {
    draw1: ({ p, t }) => pair(p, t),
  },
  read: {
    read1: ({ p, t }) => [r`השטחים: $T_1\approx${nice(area(p, t, 1))}$, $\ T_2\approx${nice(area(p, t, 2))}$`],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
