import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, circle, dot, ngon, turn, vec } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ t }) => [circle(), { m: 'dot', at: [0, 1], r: 11, hollow: true, color: 'c' }, ...vec(polar(1, 3 * t), 'a', 'z^3')],
    draw2: ({ t }) => [circle(), ...ngon(4, 1, t / 4), dot(polar(1.35, t), 'b', 'w')],
  },
  read: {
    read1: ({ t }) => [r`$3\theta=${3 * t}^\circ$`],
  },
  format: {
    format1: deg,
    format2: (v) => `${turn(v)}^\\circ`,
  },
  predicate: {
    predicate1: ({ t }) => t === 30 || t === 150 || t === 270,
    predicate2: ({ t }) => t === 210 || t === 330,
    predicate4: ({ t }) => t === 340 || t === 380,
  },
} satisfies GuideBehaviors;
