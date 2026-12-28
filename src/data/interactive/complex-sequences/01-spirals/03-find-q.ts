import { type GuideBehaviors } from '../../decode.ts';
import { deg, terms, nice, turn } from '../_kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ p, t }) => [{ m: 'ring', at: [27, 0], r: 3, color: 'c' }, ...terms([8, 0], [p, t], 4, { mark: [4] })],
  },
  read: {
    read1: ({ p, t }) => [r`$|a_4|=8\cdot${p}^3\approx${nice(8 * p ** 3, 1)}$, $\quad\arg a_4=3\cdot${t}^\circ=${3 * t}^\circ$`],
  },
  format: {
    format1: deg,
  },
  predicate: {
    predicate1: ({ p, t }) => p === 1.5 && (t === 120 || t === 240),
    predicate2: ({ t }) => t !== 0 && turn(3 * t) === 0,
    predicate3: ({ t }) => turn(3 * t) === 180,
  },
} satisfies GuideBehaviors;
