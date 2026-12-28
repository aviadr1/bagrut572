import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { arrow, circle, dot, ngon, text } from '../kit';
export default {
  draw: {
    draw1: ({ m }) => [circle(), ...ngon(8, 1, 0), arrow([0, 0], polar(1, 45 * m), 'b'), dot(polar(1, 45 * m), 'b'), text(polar(1.25, 135), '3', 'c')],
    draw2: ({ n }) => { const p = [0, 1, 2].map((k) => polar(1, (360 * k) / n)), s1 = p[0], s2: [number, number] = [s1[0] + p[1][0], s1[1] + p[1][1]], s3: [number, number] = [s2[0] + p[2][0], s2[1] + p[2][1]]; return [arrow([0, 0], s1, 'a'), arrow(s1, s2, 'b'), arrow(s2, s3, 'c'), dot(s3, 'fg')]; },
  },
  predicate: {
    predicate1: ({ m }) => m === 10 || m === 12,
  },
} satisfies GuideBehaviors;
