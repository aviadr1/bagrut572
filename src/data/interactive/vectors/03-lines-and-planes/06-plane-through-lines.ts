import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { BOX_BACK, BOX_FRONT, box, go, r, scene, type P3 } from '../scene';
const P = box(2, 4, 4), S = scene(P, 28, 16), X: P3 = [1, 0, 0];
const slide = (k: number): Mark[] => {
  const a = go(P['B'], [-k, X]), b = go(P["C'"], [-k, X]), met = k === 2;
  return [...(met ? [S.face([P['A'], P['C'], P["D'"]], 'c')] : []), ...S.edges(BOX_BACK, { color: 'muted', dash: true, width: 1.2 }), ...S.edges(BOX_FRONT, { width: 1.5 }),
    S.seg(P['B'], P["C'"], { color: 'a', width: 3 }), S.seg(P['C'], P["D'"], { color: 'd', width: 3 }), ...(k ? [S.seg(a, b, { color: 'a', width: 2.5, dash: true })] : []), ...S.names("A B C D A' B' C' D'", "B-C' C-D'")];
};

export default {
  draw: {
    draw1: ({ k }) => slide(k),
  },
  read: {
    read1: ({ k }) => [k === 2 ? r`העותק הוא $AD'$` : r`הזזה של $${k}$ מתוך $AB=2$`],
  },
} satisfies GuideBehaviors;
