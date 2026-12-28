import { type GuideBehaviors } from '../../decode.ts';
import { alg, vec } from '../kit';
export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'ring', at: [3, 2], r: 0.45, color: 'c' }, { m: 'seg', a: [2 * x - 1, 0], b: [2 * x - 1, 3 - y], dash: true, color: 'muted' }, { m: 'seg', a: [0, 3 - y], b: [2 * x - 1, 3 - y], dash: true, color: 'muted' }, { m: 'dot', at: [2 * x - 1, 3 - y], color: 'b', label: 'w' }],
    draw2: ({ k }) => [{ m: 'poly', close: false, dash: true, color: 'muted', pts: Array.from({ length: 36 }, (_, j) => { const t = -4 + j / 5; return [t * t + t - 6, t - 2] as [number, number]; }) }, ...vec([k * k + k - 6, k - 2], 'b', 'w')],
  },
  read: {
    read1: ({ x, y }) => [`$w=${alg(2 * x - 1, 3 - y)}$`],
    read2: ({ k }) => [`$w=${alg(k * k + k - 6, k - 2)}$`],
  },
  predicate: {
    predicate1: ({ k }) => k === -4 || k === 3,
  },
} satisfies GuideBehaviors;
