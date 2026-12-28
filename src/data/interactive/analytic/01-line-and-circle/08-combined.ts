import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
const r = String.raw;
const K: XY = [1, 2], T: XY = [4, 6], P: XY = [0, 9], S: XY = [-3, 5];
const names: Mark[] = [{ m: 'dot', at: K, label: 'K' }, { m: 'dot', at: T, label: 'T' }, { m: 'dot', at: P, label: 'P' }, { m: 'dot', at: S, label: 'S' }];

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'ring', at: [x, y], r: Math.hypot(x, y - 9), color: 'd' }, { m: 'poly', pts: [P, T, K, S], close: true, color: 'muted', dash: true }, ...names],
  },
  read: {
    read1: ({ x, y }) => [r`$M\left(${x},\,${y}\right)$`],
  },
  predicate: {
    predicate1: ({ x, y }) => Math.hypot(x - 0.5, y - 5.5) <= 0.8,
    predicate2: ({ x, y }) => x * x + (y - 9) ** 2 === (x - 4) ** 2 + (y - 6) ** 2,
  },
} satisfies GuideBehaviors;
