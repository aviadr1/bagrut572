import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, circle, vec } from '../kit';
export default {
  draw: {
    draw1: ({ m, t }) => [circle(), ...vec(polar(m * m, 2 * t), 'c', 'z^2'), ...vec(polar(m, 180 - t), 'a', '-\\bar{z}')],
  },
  format: {
    format1: deg,
  },
  predicate: {
    predicate1: ({ m, t }) => Math.abs(m - 1) < 1e-9 && t === 60,
    predicate2: ({ m, t }) => Math.abs(m - 1) < 1e-9 && (t === 180 || t === 300),
    predicate3: ({ m }) => Math.abs(m - 1) < 1e-9,
  },
} satisfies GuideBehaviors;
