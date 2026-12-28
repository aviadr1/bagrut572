import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, alg, vec } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ m, t }) => [...vec(polar(2, 25), 'a', 'w'), { m: 'arrow', a: [0, 0], b: polar(m, t), color: 'b' }],
  },
  read: {
    read1: ({ m, t }) => [r`$\dfrac zw=${alg(...polar(m / 2, t - 25))}$`],
  },
  format: {
    format1: deg,
  },
  predicate: {
    predicate1: ({ t }) => t === 115 || t === 295,
    predicate2: ({ t }) => t === 90 || t === 270,
  },
} satisfies GuideBehaviors;
