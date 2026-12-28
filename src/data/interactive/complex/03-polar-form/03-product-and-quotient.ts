import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, cis, turn, vec } from '../kit';
export default {
  draw: {
    draw1: ({ m, t }) => [{ m: 'ring', at: polar(3, 100), r: 0.3, color: 'c' }, ...vec(polar(1.5, 40), 'a', 'z'), { m: 'arrow', a: [0, 0], b: polar(m, t), color: 'b' }, ...vec(polar(1.5 * m, 40 + t), 'c', 'zw', true)],
    draw2: ({ m, t }) => [{ m: 'ring', at: [1, 0], r: 0.2, color: 'c' }, ...vec(polar(2, 50), 'a', 'z'), { m: 'arrow', a: [0, 0], b: polar(m, t), color: 'b' }, ...vec(polar(2 * m, 50 + t), 'c', 'zw', true)],
  },
  read: {
    read1: ({ m, t }) => [`$w=${cis(m, t)}$`, `$zw=${cis(1.5 * m, turn(40 + t))}$`],
    read2: ({ m, t }) => [`$zw=${cis(2 * m, turn(50 + t))}$`],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
