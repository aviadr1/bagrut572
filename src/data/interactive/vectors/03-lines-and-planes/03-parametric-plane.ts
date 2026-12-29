import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { axes, go, r, scene, type P3 } from '../scene';
const a: P3 = [1, 0, 1], u: P3 = [1, 1, 0], v: P3 = [0, 1, 2], D: P3 = [3, 1, -1];
const S = scene({ a: [4, 0, 0], b: [0, 4.6, 0], c: [0, 0, 4], d: [3, 2, -1.6], e: [0, -1.6, 0] }, 35, 14);
const plane = (s: number, t: number): Mark[] => {
  const p = go(a, [s, u]), e = go(p, [t, v]);
  return [...axes(S, 3.6, 4.2, 3.6), S.face([go(a, [-1, u], [-1, v]), go(a, [2.4, u], [-1.2, v]), go(a, [2.4, u], [1.3, v]), go(a, [-1, u], [1.3, v])], 'c'),
    { m: 'dot', at: S.at(D), color: 'd', r: 8, hollow: true }, { m: 'text', at: [S.at(D)[0] + 0.35, S.at(D)[1] - 0.1], text: 'D', color: 'd' },
    ...(s ? S.arrow(a, p, 'a') : []), ...(t ? S.arrow(p, e, 'e') : []), S.dot(a, 'fg', 4), S.dot(e, 'b', 6)];
};

export default {
  draw: {
    draw1: ({ s, t }) => plane(s, t),
  },
  read: {
    read1: ({ s, t }) => [r`אתם ב $(${1 + s},\ ${s + t},\ ${1 + 2 * t})$`],
  },
} satisfies GuideBehaviors;
