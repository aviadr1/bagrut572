import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { wave, type Pt } from '../../../topics/g10-functions/graphs';
const r = String.raw;
const PTS: Pt[] = [[-6, 2.5], [-3, -2], [1, 2], [4, -2.5]];
const f = wave(PTS);
const graph: Mark[] = [{ m: 'fn', f, from: -6, to: 4, color: 'a' }, { m: 'dot', at: [-6, 2.5], color: 'a' }, { m: 'dot', at: [4, -2.5], color: 'a' }];

export default {
  curve: {
    curve1: f,
    curve2: f,
    curve3: (x) => (x - 2) ** 2,
  },
  draw: {
    draw1: ({ t }) => [...graph, { m: 'seg', a: [t, 0], b: [t, f(t)], color: 'b', width: 3 }],
  },
  read: {
    read1: ({ t }) => [r`$x=${t}$, הגובה בקירוב $${Math.round(f(t) * 100) / 100}$`],
  },
  position: {
    position1: ({ t }) => f(t),
  },
  predicate: {
    predicate1: ({ t }) => t === 3 || t === -5,
  },
} satisfies GuideBehaviors;
