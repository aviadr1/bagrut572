import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { axes, go, r, scene, type P3 } from '../scene';
const A: P3 = [2, 1, 0], B: P3 = [1, 3, 2], S = scene({ a: [3.4, 0, 0], b: [0, 4.4, 0], c: [0, 0, 3.4], d: [3, 4, 0], e: [3.6, 0, -0.4] }, 28, 20);
const name = (p: P3, t: string, color: 'fg' | 'd'): Mark => ({ m: 'text', at: [S.at(p)[0] + (t === 'A' ? -0.12 : 0.3), S.at(p)[1] + (t === 'A' ? -0.3 : 0.12)], text: t, color });
const walk = (x: number, y: number, z: number): Mark[] => {
  const p = go(A, [x, [1, 0, 0]]), q = go(p, [y, [0, 1, 0]]), e = go(q, [z, [0, 0, 1]]);
  return [...axes(S, 3.2, 4.2, 3.2), S.seg(B, [1, 3, 0], { color: 'muted', dash: true, width: 1.2 }), S.dot([1, 3, 0], 'muted', 3), S.dot(A, 'fg'), name(A, 'A', 'fg'), { m: 'dot', at: S.at(B), color: 'd', r: 8, hollow: true }, name(B, 'B', 'd'),
    ...(x ? S.arrow(A, p, 'a') : []), ...(y ? S.arrow(p, q, 'c') : []), ...(z ? S.arrow(q, e, 'b') : []), S.dot(e, 'b', 5)];
};

export default {
  draw: {
    draw1: ({ x, y, z }) => walk(x, y, z),
  },
  read: {
    read1: ({ x, y, z }) => [r`הגעתם ל $(${2 + x},\ ${1 + y},\ ${z})$`],
  },
} satisfies GuideBehaviors;
