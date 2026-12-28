import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { box, scene } from '../scene';
const P = box(4, 4, 3);
const view = (el: number): Mark[] => {
  const S = scene(P, 20, el);
  return [...S.edges("A-B B-C C-D D-A A-A' B-B' C-C' D-D' A'-B' B'-C' C'-D' D'-A'", { color: 'muted', width: 1.2 }),
    S.seg('B', 'D', { color: 'a', width: 3.4 }), S.seg("A'", "C'", { color: 'd', width: 3.4 }), ...(el < 80 ? S.names("A B C D A' B' C' D'") : S.names("A' B' C' D'"))];
};

export default {
  draw: {
    draw1: ({ e }) => view(e),
  },
  read: {
    read1: ({ e }) => [e === 90 ? 'מבט בדיוק מלמעלה' : e <= 10 ? 'מבט בגובה העיניים' : 'מבט מהצד, מעט מלמעלה'],
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
} satisfies GuideBehaviors;
