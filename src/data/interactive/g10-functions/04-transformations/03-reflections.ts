import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { broken, type Pt } from '../../../topics/g10-functions/graphs';
const r = String.raw;
const PTS: Pt[] = [[-3, 1], [-1, -1], [2, 3], [4, 2]];
const f = broken(PTS);

export default {
  draw: {
    draw1: (): Mark[] => [{ m: 'fn', f, color: 'a' }, { m: 'dot', at: [2, 3], color: 'a' }],
  },
  read: {
    read1: (s) => [r`$Q(${s.x},${s.y})$`],
  },
  predicate: {
    predicate1: (s) => s.x === -2 && s.y === 3,
    predicate2: (s) => s.x === 2 && s.y === -3,
    predicate3: (s) => s.x === -2 && s.y === -3,
    predicate4: (s) => s.x === -2,
  },
  curve: {
    curve1: f,
    curve2: (x) => -f(x),
    curve3: (x) => f(-x),
    curve4: (x) => -f(-x),
  },
} satisfies GuideBehaviors;
