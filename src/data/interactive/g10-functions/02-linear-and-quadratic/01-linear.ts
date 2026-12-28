import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type State } from '../../types';
const r = String.raw;
const goalPts: Mark[] = [{ m: 'ring', at: [1, 4], r: 0.28, color: 'd' }, { m: 'ring', at: [3, 0], r: 0.28, color: 'd' }];
const f = (s: State) => (x: number) => s.m! * x + s.b!;

export default {
  draw: {
    draw1: (s) => [...goalPts, { m: 'fn', f: f(s), color: 'a' }],
  },
  read: {
    read1: (s) => [r`$y=${s.m}x${s.b! < 0 ? s.b : `+${s.b}`}$`],
  },
  predicate: {
    predicate1: (s) => s.m === -2 && s.b === 6,
    predicate2: (s) => s.m === -2,
    predicate3: (s) => s.m! + s.b! === 4,
    predicate4: (s) => s.m! > 0,
  },
} satisfies GuideBehaviors;
