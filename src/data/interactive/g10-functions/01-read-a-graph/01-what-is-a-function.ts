import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { broken } from '../../../topics/g10-functions/graphs';
const r = String.raw;
const PTS: [number, number][] = [[0, 2], [3, 8], [5, 8], [9, 0]];
const f = broken(PTS);
const graph: Mark[] = [{ m: 'poly', pts: PTS, color: 'a' }, { m: 'dot', at: [0, 2], color: 'a' }, { m: 'dot', at: [9, 0], color: 'a' }];

export default {
  draw: {
    draw1: ({ t }) => [...graph, { m: 'seg', a: [-1, 4], b: [10.5, 4], color: 'c', dash: true }, { m: 'seg', a: [t, 0], b: [t, f(t)], color: 'b', dash: true }],
  },
  read: {
    read1: ({ t }) => [r`$f(${t})=${f(t)}$`],
  },
  position: {
    position1: ({ t }) => f(t),
  },
} satisfies GuideBehaviors;
