import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { wave, type Pt } from '../../../topics/g10-functions/graphs';
const r = String.raw;
const EVEN: Pt[] = [[-5, 3], [-3, -1], [0, 3], [3, -1], [5, 3]];
const f = wave(EVEN);

export default {
  draw: {
    draw2: (s): Mark[] => [{ m: 'dot', at: [2, -3], color: 'a' }, { m: 'dot', at: [0, 0], color: 'fg' }, { m: 'seg', a: [2, -3], b: [s.x!, s.y!], color: 'muted', dash: true }],
  },
  read: {
    read1: (s) => [r`$Q(${s.x},${s.y})$`],
  },
  predicate: {
    predicate1: (s) => s.x === -3 && s.y === -1,
    predicate2: (s) => s.x === -3 && s.y === 1,
    predicate3: (s) => s.x === 3,
    predicate4: (s) => s.x === -3,
    predicate6: (s) => s.x === -2 && s.y === 3,
    predicate7: (s) => s.x === -2 && s.y === -3,
    predicate8: (s) => s.x === 2,
    predicate9: (s) => s.x === -2,
  },
  curve: {
    curve1: f,
    curve2: f,
  },
} satisfies GuideBehaviors;
