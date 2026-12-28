import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, circle, vec } from '../kit';

export default {
  draw: {
    draw1: ({ r: m, t }) => [circle(), ...vec(polar(m, -t), 'a', '\\bar{z}'), ...vec(polar(m ** 3, 3 * t), 'c', 'z^3')],
  },
  format: {
    format1: deg,
  },
  predicate: {
    predicate1: ({ r: m, t }) => Math.abs(m - 1) < 1e-9 && (t === 90 || t === 270),
    predicate2: ({ r: m, t }) => Math.abs(m - 1) < 1e-9 && t % 180 === 0,
    predicate3: ({ t }) => t === 90 || t === 270,
    predicate4: ({ r: m }) => Math.abs(m - 1) < 1e-9,
  },
} satisfies GuideBehaviors;
