import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { BOX_BACK, BOX_FRONT, box, r, scene, type P3 } from '../scene';
const pic = (h: number): Mark[] => {
  const P = { ...box(2, 4, h), M: [2, 2, 0] as P3 }, S = scene(P, 28, 16);
  return [...S.edges(BOX_BACK, { color: 'muted', dash: true, width: 1.2 }), ...S.edges(BOX_FRONT, { width: 1.5 }), S.seg('B', "D'", { color: 'a' }), S.seg("A'", 'M', { color: 'd' }), S.dot('M', 'd', 4), ...S.names("A B C D A' B' C' D' M", "B-D' A'-M")];
};

export default {
  draw: {
    draw1: ({ h }) => pic(h),
  },
  read: {
    read1: ({ h }) => [r`$@BD'\cdot@A'M=${+(4 - h * h).toFixed(2)}$`],
  },
} satisfies GuideBehaviors;
