import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { mid, r, scene, type P3 } from '../scene';
const Q = Math.sqrt(6), A: P3 = [0, 0, 0], B: P3 = [2, 0, 0], C: P3 = [0, 2, 0], T: P3 = [0, 0, Q];
const S = scene({ A, B, C, S: T }, 20, 20);
const deg = (k: number) => { const x = mid(B, C, k); return (Math.atan2(Q, Math.hypot(x[0], x[1])) * 180) / Math.PI; };
const pic = (k: number): Mark[] => {
  const X = mid(B, C, k), at = S.at(X);
  return [S.face(['S', 'B', 'C'], 'c'), ...S.edges('A-B A-C A-S', { color: 'muted', dash: true, width: 1.3 }), ...S.edges('B-C S-B S-C', { width: 1.6 }), S.seg('S', X, { color: 'a' }), S.seg('A', X, { color: 'a', dash: true }), S.dot(X, 'b', 6), { m: 'text', at: [at[0] + 0.1, at[1] - 0.32], text: 'X', color: 'b' }, ...S.names('A B C S')];
};

export default {
  draw: {
    draw1: ({ k }) => pic(k),
  },
  read: {
    read1: ({ k }) => [r`$\angle SXA\approx${deg(k).toFixed(1)}^\circ$`, r`$@AX\cdot@BC=${+(8 * k - 4).toFixed(1)}$`],
  },
  predicate: {
    predicate1: ({ k }) => Math.abs(k - 0.5) < 0.01,
    predicate2: ({ k }) => Math.abs(k - 0.5) < 0.15,
  },
} satisfies GuideBehaviors;
