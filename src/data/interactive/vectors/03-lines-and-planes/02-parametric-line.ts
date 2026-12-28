import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { axes, go, r, scene, type P3 } from '../scene';
const a: P3 = [1, 0, 2], u: P3 = [1, 2, -1];
const S = scene({ a: [4, 0, 0], b: [0, 6, 0], c: [0, 0, 4], d: [4, 6, 0], e: [0, -2, 0], f: [4, -2, 0], g: [0, -2, 3] }, 25, 20);
const line = (t: number): Mark[] => [
  S.face([[0, -2, 0], [4, -2, 0], [4, 6, 0], [0, 6, 0]], 'muted'), ...axes(S, 3.8, 5.8, 3.6),
  S.seg(go(a, [-1, u]), go(a, [2, u]), { color: 'a', width: 1.6 }), ...(t ? S.arrow(a, go(a, [t, u]), 'a') : []),
  S.dot(a, 'fg', 4), S.dot(go(a, [t, u]), 'b', 7), { m: 'text', at: [S.at(a)[0], S.at(a)[1] + 0.3], text: 'A' },
];

export default {
  draw: {
    draw1: ({ t }) => line(t),
  },
  read: {
    read1: ({ t }) => [r`$(1,0,2)+${t}\cdot(1,2,-1)=(${1 + t},\ ${2 * t},\ ${2 - t})$`],
  },
} satisfies GuideBehaviors;
