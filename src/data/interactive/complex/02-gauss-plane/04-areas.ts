import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
import { alg, dot } from '../kit';
export default {
  draw: {
    draw1: ({ a, b }) => [{ m: 'poly', pts: [[0, 0], [4, 0], [a, b]], close: true, fill: true, color: 'a' }, dot([4, 0], 'a')],
    draw2: ({ u, v }) => { const p = ([a, b]: XY): XY => [a + u, b + v]; const A = p([-2, -1]), B = p([2, 0]), C = p([-1, 3]); return [{ m: 'poly', pts: [A, B, C], close: true, fill: true, color: 'a' }, dot(A, 'b', 'A'), dot(B, 'b', 'B'), dot(C, 'b', 'C')]; },
  },
  read: {
    read1: ({ a, b }) => [`$z=${alg(a, b)}$`],
    read2: ({ u, v }) => [`$A=${alg(-2 + u, -1 + v)}$`, `$B=${alg(2 + u, v)}$`, `$C=${alg(-1 + u, 3 + v)}$`],
  },
  predicate: {
    predicate1: ({ b }) => Math.abs(b) === 3,
    predicate2: ({ b }) => Math.abs(b) < 3,
    predicate4: ({ u, v }) => (u === 2 && v === 1) || (u === -2 && v === 0) || (u === 1 && v === -3),
  },
} satisfies GuideBehaviors;
