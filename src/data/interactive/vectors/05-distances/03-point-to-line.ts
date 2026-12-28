import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { go, r, scene, type P3 } from '../scene';
const P: P3 = [0, 5, 2], A: P3 = [0, 1, 3], u: P3 = [1, 1, 0];
const S = scene({ P, a: go(A, [-1, u]), b: go(A, [4.6, u]) }, 135, 62);
const pic = (t: number): Mark[] => {
  const X = go(A, [t, u]);
  return [S.seg(go(A, [-1, u]), go(A, [4.6, u]), { color: 'a', width: 2 }), S.seg(P, X, { color: t === 2 ? 'b' : 'd' }), S.dot(P, 'fg', 5), S.dot(X, 'b', 6), S.name('P', 0.4, -0.1), { m: 'text', at: [S.at(X)[0], S.at(X)[1] + 0.25], text: 'X', color: 'b' }];
};

export default {
  draw: {
    draw1: ({ t }) => pic(t),
  },
  read: {
    read1: ({ t }) => [r`$@PX=(${t},\ ${t - 4},\ 1)$`, r`$PX\approx${Math.sqrt(t * t + (t - 4) ** 2 + 1).toFixed(2)}$`],
  },
} satisfies GuideBehaviors;
