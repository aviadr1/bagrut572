import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { axes, r, scene, type P3 } from '../scene';
const A: P3 = [0, 0, 0], B: P3 = [6, 0, 0], C: P3 = [6, 6, 0], D: P3 = [0, 6, 0], T: P3 = [3, 3, 5];
const S = scene({ A, B, C, D, S: T, x: [11, 0, 0], y: [0, 8.4, 0], z: [0, 0, 6] }, 25, 20);
const pyr = (x: number, y: number, z: number): Mark[] => [
  ...axes(S, 10.4, 8, 5.6), ...S.edges('A-S A-B A-D', { color: 'muted', dash: true, width: 1.2 }), ...S.edges('B-C C-D S-B S-C S-D', { width: 1.6 }),
  S.seg([x, 0, 0], [x, y, 0], { color: 'c', dash: true, width: 1.4 }), S.seg([0, y, 0], [x, y, 0], { color: 'c', dash: true, width: 1.4 }), S.seg([x, y, 0], [x, y, z], { color: 'b', width: 2.4 }),
  S.dot([x, y, 0], 'c', 4), S.dot([x, y, z], 'b', 6), ...S.names('B C D S'),
];

export default {
  draw: {
    draw1: ({ x, y, z }) => pyr(x, y, z),
  },
  read: {
    read1: ({ x, y, z }) => [r`הנקודה: $(${x},\ ${y},\ ${z})$`],
  },
} satisfies GuideBehaviors;
