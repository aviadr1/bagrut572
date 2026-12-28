import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { r, scene, type P3 } from '../scene';
const O: P3 = [0, 0, 0], N1: P3 = [1, 2, -2];
const S = scene({ a: [3, 4, -6], b: [-2, 4, 2], c: [0, -3.5, 0], d: [0, 7.5, 0], o: O }, 15, 18);
const pic = (k: number, m: number): Mark[] => [S.seg([-0.5, -1, 1], [2.6, 5.2, -5.2], { color: 'muted', dash: true, width: 1.2 }), ...S.arrow(O, [k, 4, m], 'b', '\\u{n₂}', -1), ...S.arrow(O, N1, 'a', '\\u{n₁}'), S.dot(O, 'fg', 4)];

export default {
  draw: {
    draw1: ({ k, m }) => pic(k, m),
  },
  read: {
    read1: ({ k, m }) => [r`$~n_1=(1,2,-2)$, $\quad~n_2=(${k},4,${m})$`],
  },
} satisfies GuideBehaviors;
