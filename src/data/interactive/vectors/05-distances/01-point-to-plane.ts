import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { go, r, scene, type P3 } from '../scene';
const P: P3 = [3, 1, 4], H: P3 = [2, -1, 2], w: P3 = [2, -1, 0], v: P3 = [0, 1, -1];
const corners = [go(H, [1.6, w], [2.4, v]), go(H, [-1.6, w], [2.4, v]), go(H, [-1.6, w], [-1.6, v]), go(H, [1.6, w], [-1.6, v])];
const S = scene({ P, a: corners[0], b: corners[1], c: corners[2], d: corners[3] }, -35, 25);
const pic = (q: number): Mark[] => {
  const Q = go(H, [q, w]);
  return [S.face(corners, 'c'), S.seg(go(H, [-1.5, w]), go(H, [1.5, w]), { color: 'muted', dash: true, width: 1.2 }), S.seg(P, Q, { color: q === 0 ? 'b' : 'a' }), S.dot(Q, 'b', 6), S.dot(P, 'fg', 5), S.name('P', 0.35, 0.1), { m: 'text', at: [S.at(Q)[0], S.at(Q)[1] - 0.5], text: 'Q', color: 'b' }];
};

export default {
  draw: {
    draw1: ({ q }) => pic(q),
  },
  read: {
    read1: ({ q }) => [r`$@QP=(${1 - 2 * q},\ ${2 + q},\ 2)$`, r`$PQ\approx${Math.sqrt(9 + 5 * q * q).toFixed(2)}$`],
  },
  predicate: {
    predicate1: ({ q }) => Math.abs(q) === 0.5,
  },
} satisfies GuideBehaviors;
