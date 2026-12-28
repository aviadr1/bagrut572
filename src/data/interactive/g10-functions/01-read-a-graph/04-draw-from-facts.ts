import { type GuideBehaviors } from '../../decode.ts';
import { type State } from '../../types';
import { broken, wave, type Pt } from '../../../topics/g10-functions/graphs';
const line = (s: State): Pt[] => [[-4, s.a!], [-1, s.b!], [2, s.c!], [5, s.d!]];

export default {
  draw: {
    draw1: (s) => [{ m: 'poly', pts: line(s), color: 'a' }],
  },
  predicate: {
    predicate1: (s) => s.b === 3 && s.c === -2 && s.d === 0 && s.a! < 3,
    predicate2: (s) => s.b !== 3,
    predicate3: (s) => s.c !== -2,
    predicate4: (s) => s.d !== 0,
    predicate5: (s) => s.a! >= 3,
  },
  curve: {
    curve1: wave([[-3, -2], [-1, 2], [3, -2], [5, 2]]),
    curve2: broken([[-3, -3], [5, 1]]),
    curve3: (x) => -((x - 1) ** 2) / 2,
    curve4: (x) => (x - 1) ** 2 / 3 + 1,
  },
} satisfies GuideBehaviors;
