import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { BOX_BACK, BOX_FRONT, box, go, r, scene, type P3 } from '../scene';
const P = box(3.2, 4, 2.6), S = scene(P);
const u: P3 = [3.2, 0, 0], v: P3 = [0, 4, 0], w: P3 = [0, 0, 2.6];
const body = [...S.edges(BOX_FRONT), ...S.edges(BOX_BACK, { dash: true }), ...S.names("A B C D A' B' C' D'")];
const walk = (x: number, y: number, z: number): Mark[] => {
  const p = go(P.D, [y, v]), q = go(p, [x, u]), e = go(q, [z, w]);
  return [...(y ? S.arrow('D', p, 'c') : []), ...(x ? S.arrow(p, q, 'a') : []), ...(z ? S.arrow(q, e, 'b') : []), S.dot('D', 'fg', 5), S.dot(e, 'e', 7)];
};

export default {
  draw: {
    draw1: ({ x, y, z }) => [...body, ...walk(x, y, z)],
  },
  read: {
    read1: ({ x, y, z }) => [r`$${x}\cdot~u+(${y})\cdot~v+(${z})\cdot~w$`],
  },
} satisfies GuideBehaviors;
