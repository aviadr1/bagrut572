import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { mid, r, scene, type P3 } from '../scene';
const A: P3 = [0, 0, 0], B: P3 = [4, 0, 0], C: P3 = [1, 4, 0], T: P3 = [0.6, 1, 4.4];
const S = scene({ A, B, C, S: T }, 20, 18);
const pic = (k: number): Mark[] => {
  const M = mid(T, C, k), at = S.at(M);
  return [S.face([M, 'A', 'B'], 'b'), S.face([M, 'B', 'C'], 'b'), ...S.edges('A-C', { color: 'muted', dash: true, width: 1.3 }), ...S.edges('A-B B-C S-A S-B S-C', { width: 1.6 }), S.seg(M, 'A', { color: 'b', dash: true, width: 2 }), S.seg(M, 'B', { color: 'b', width: 2 }), S.dot(M, 'b', 6), { m: 'text', at: [at[0] + 0.35, at[1] + 0.05], text: 'M', color: 'b' }, ...S.names('A B C S')];
};

export default {
  draw: {
    draw1: ({ k }) => pic(k),
  },
  read: {
    read1: ({ k }) => [r`$SM=${k}\cdot SC$`],
  },
  predicate: {
    predicate1: ({ k }) => Math.abs(k - 0.75) < 0.001,
    predicate2: ({ k }) => Math.abs(k - 0.25) < 0.03,
  },
} satisfies GuideBehaviors;
