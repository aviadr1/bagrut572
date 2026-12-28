import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { circle, line, ngon } from '../kit';
const r = String.raw;
const area = (n: number, R: number) => (n / 2) * R * R * Math.sin((2 * Math.PI) / n);

export default {
  draw: {
    draw1: ({ n }) => [circle(), ...ngon(n, 1, 0), line([0, 0], [1, 0], 'b', false), line([0, 0], polar(1, 360 / n), 'b', false)],
    draw2: ({ n, R }) => [circle(R), ...ngon(n, R, 90)],
  },
  predicate: {
    predicate2: ({ n, R }) => Math.abs(area(n, R) - 12) < 1e-6,
    predicate3: ({ n, R }) => Math.abs(area(n, R) - 12) < 0.6,
    predicate4: ({ n, R }) => area(n, R) < 12,
  },
  read: {
    read1: ({ n, R }) => [r`$S=\frac{${n}}2\cdot${Math.round(R * R * 100) / 100}\cdot\sin${Math.round(3600 / n) / 10}^\circ$`],
  },
} satisfies GuideBehaviors;
