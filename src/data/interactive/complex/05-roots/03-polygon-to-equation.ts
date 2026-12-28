import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, circle, dot, line, ngon } from '../kit';
export default {
  draw: {
    draw1: ({ n, t }) => [circle(), ...ngon(n, 1, t, 'c'), { m: 'dot', at: polar(1, 20), r: 11, hollow: true, color: 'a' }, { m: 'dot', at: polar(1, 60), r: 11, hollow: true, color: 'a' }],
    draw2: ({ n }) => [circle(), ...ngon(n, 1, 0, 'c').slice(0, 1), ...Array.from({ length: 4 }, (_, k) => dot(polar(1, 90 * k), 'a')), ...Array.from({ length: 6 }, (_, k) => dot(polar(1, 60 * k), 'b')), ...Array.from({ length: n }, (_, k) => line([0, 0], polar(0.95, (360 * k) / n), 'muted'))],
  },
  format: {
    format1: deg,
  },
  predicate: {
    predicate2: ({ n }) => n % 4 === 0,
    predicate3: ({ n }) => n % 6 === 0,
  },
} satisfies GuideBehaviors;
