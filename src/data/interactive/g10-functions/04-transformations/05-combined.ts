import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { broken, type Pt } from '../../../topics/g10-functions/graphs';
const r = String.raw;
const PTS: Pt[] = [[-3, -1], [-1, 1], [1, -1], [3, 1]];
const f = broken(PTS);

export default {
  draw: {
    draw1: ({ a, k }): Mark[] => [{ m: 'fn', f, color: 'muted' }, { m: 'fn', f: (x) => a! * f(x) + k!, color: 'a' }, { m: 'dot', at: [-1, -4], color: 'b' }, { m: 'dot', at: [1, 0], color: 'b' }, { m: 'dot', at: [-1, a! + k!], color: 'a' }, { m: 'dot', at: [1, k! - a!], color: 'a' }],
  },
  read: {
    read1: ({ a, k }) => [r`ב־$x=-1$: $${a! + k!}$`, r`ב־$x=1$: $${k! - a!}$`],
  },
  curve: {
    curve1: f,
  },
} satisfies GuideBehaviors;
