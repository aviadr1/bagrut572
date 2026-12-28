import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { BOX_BACK, BOX_FRONT, box, r, scene, type P3, type Points } from '../scene';
const P: Points = { ...box(4, 4, 6), M: [4, 0, 3] }, S = scene(P, 28, 18);
const cut = (n: number): Mark[] => {
  const N: P3 = [0, 4, n], at = S.at(N);
  return [...(n === 3 ? [S.face([P['A'], P['M'], P["C'"], N], 'c')] : []), ...S.edges(BOX_BACK, { color: 'muted', dash: true, width: 1.2 }), ...S.edges(BOX_FRONT, { width: 1.5 }),
    S.seg(P['A'], P['M'], { color: 'a', width: 2.6 }), S.seg(P['M'], P["C'"], { color: 'a', width: 2.6 }), S.seg(P["C'"], N, { color: 'b', width: 2.6 }), S.seg(N, P['A'], { color: 'b', width: 2.6, dash: true }),
    S.dot(P['M'], 'a', 4), S.dot(N, 'b', 6), { m: 'text', at: [at[0] + 0.45, at[1]], text: 'N', color: 'b' }, ...S.names("A B C D A' B' C' D' M", "A-M M-C'")];
};

export default {
  draw: {
    draw1: ({ n }) => cut(n),
  },
  read: {
    read1: ({ n }) => [r`$@AN=(0,4,${n})$, $\quad@MC'=(0,4,3)$`],
  },
} satisfies GuideBehaviors;
