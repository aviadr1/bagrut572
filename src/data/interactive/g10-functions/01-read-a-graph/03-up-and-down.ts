import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { wave, type Pt } from '../../../topics/g10-functions/graphs';
const r = String.raw;
const PTS: Pt[] = [[-5, -1], [-3, 2], [1, -2], [5, 4]];
const f = wave(PTS);
const graph: Mark[] = [{ m: 'fn', f, from: -5, to: 5, color: 'a' }, { m: 'dot', at: [-5, -1], color: 'a' }, { m: 'dot', at: [5, 4], color: 'a' }];

export default {
  curve: {
    curve1: f,
    curve2: f,
    curve3: f,
  },
  draw: {
    draw1: ({ t }) => [...graph, { m: 'fn', f, from: -5, to: Math.max(t, -4.99), color: 'b' }],
  },
  read: {
    read1: ({ t }) => [r`$x=${t}$, הגובה בקירוב $${Math.round(f(t) * 100) / 100}$`],
  },
  position: {
    position1: ({ t }) => f(t),
  },
} satisfies GuideBehaviors;
