import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { go, r, scene, type P3 } from '../scene';
const P: P3 = [4, 3, 2], n: P3 = [1, 1, 1], H: P3 = [2, 1, 0], a: P3 = [1, -1, 0], b: P3 = [1, 1, -2];
const corners = [go(H, [1.8, a], [1, b]), go(H, [-1.8, a], [1, b]), go(H, [-1.8, a], [-1, b]), go(H, [1.8, a], [-1, b])];
const S = scene({ P, R: go(P, [-5, n]), a: corners[0], b: corners[1], c: corners[2], d: corners[3] }, -70, 22);
const pic = (t: number): Mark[] => {
  const X = go(P, [t, n]);
  return [S.face(corners, 'c'), S.seg(go(P, [-5, n]), P, { color: 'muted', dash: true, width: 1.2 }), S.seg(P, X, { color: 'a' }), S.dot(H, 'c', 5), S.dot(P, 'fg', 5), S.dot(X, 'b', 6), S.name('P', 0.35, 0), { m: 'text', at: [S.at(H)[0] + 0.4, S.at(H)[1] - 0.15], text: 'H', color: 'c' }];
};

export default {
  draw: {
    draw1: ({ t }) => pic(t),
  },
  read: {
    read1: ({ t }) => [r`$P+t~n=(${4 + t},\ ${3 + t},\ ${2 + t})$`, r`$x+y+z-3=${6 + 3 * t}$`],
  },
} satisfies GuideBehaviors;
