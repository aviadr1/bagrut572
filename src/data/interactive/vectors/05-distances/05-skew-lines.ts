import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { r, scene, type P3 } from '../scene';
const S = scene({ a: [0, 0, 0], b: [4, 0, 0], c: [4, 4, 0], d: [0, 4, 0], e: [0, 0, 3], f: [4, 0, 3], g: [4, 4, 3], h: [0, 4, 3] }, 25, 18);
const room = (k: number, l: number): Mark[] => {
  const K: P3 = [k, 2, 0], L: P3 = [3, l, 3], ok = k === 3 && l === 2;
  return [S.face(['a', 'b', 'c', 'd'], 'muted'), S.face(['e', 'f', 'g', 'h'], 'muted'), S.seg([0, 2, 0], [4, 2, 0], { color: 'a' }), S.seg([3, 0, 3], [3, 4, 3], { color: 'd' }),
    S.seg(K, L, { color: ok ? 'b' : 'fg', width: 2.4 }), S.dot(K, 'a', 6), S.dot(L, 'd', 6), { m: 'text', at: [S.at(K)[0] - 0.3, S.at(K)[1] - 0.25], text: 'K', color: 'a' }, { m: 'text', at: [S.at(L)[0] + 0.1, S.at(L)[1] + 0.22], text: 'L', color: 'd' }];
};

export default {
  draw: {
    draw1: ({ k, l }) => room(k, l),
  },
  read: {
    read1: ({ k, l }) => [r`$@KL=(${3 - k},\ ${l - 2},\ 3)$`, r`$KL\approx${Math.sqrt((3 - k) ** 2 + (l - 2) ** 2 + 9).toFixed(2)}$`],
  },
} satisfies GuideBehaviors;
