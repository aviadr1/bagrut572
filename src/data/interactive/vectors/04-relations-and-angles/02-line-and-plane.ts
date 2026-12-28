import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { go, r, scene, type P3 } from '../scene';
const a: P3 = [0, 0, 3], corners: P3[] = [[-1, 2.5, -1], [4, 0, -1], [1, -2.5, 3], [-4, 0, 3]];
const S = scene({ a: corners[0], b: corners[1], c: corners[2], d: corners[3], e: [2, 0, 4], f: [-3, 0, 4.5] }, -37, 25);
const pic = (k: number): Mark[] => {
  const u: P3 = [2, 0, k], t = k === -1 ? null : -2 / (1 + k), hit = t === null || Math.abs(t) > 2.1 ? null : go(a, [t, u]);
  return [S.face(corners, 'c'), S.seg(go(a, [-2.1, u]), go(a, [2.1, u]), { color: 'a', width: 2.8 }), S.dot(a, 'fg', 4), ...(hit ? [S.dot(hit, 'b', 7)] : []), ...S.arrow([0, 0, 1], [0.8, 1.6, 2.6], 'd', '\\u{n}')];
};

export default {
  draw: {
    draw1: ({ k }) => pic(k),
  },
  read: {
    read1: ({ k }) => [r`$~u=(2,0,${k})$, $\quad~n=(1,2,2)$`, r`$~u\cdot~n=${2 + 2 * k}$`],
  },
} satisfies GuideBehaviors;
