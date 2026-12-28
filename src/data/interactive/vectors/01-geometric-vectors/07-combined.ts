import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { mid, r, scene, type P3 } from '../scene';
const pts: Record<string, P3> = { A: [0, 0, 0], B: [3.2, 0, 0], C: [3.2, 4.2, 0], D: [0, 4.2, 0], S: [1.2, 1.6, 4] };
const Y = scene(pts, 30, 16);
const tag = (p: P3, t: string, dx: number, dy: number, color: 'b' | 'c' | 'd' = 'b'): Mark => ({ m: 'text', at: [Y.at(p)[0] + dx, Y.at(p)[1] + dy], text: t, color });
const draw = (m: number, withN: boolean): Mark[] => {
  const M = mid(pts.S, pts.C, m), N = mid(pts.S, pts.B, m);
  return [
    ...Y.edges('B-C C-D S-B S-C S-D'), ...Y.names('A B C D S', 'A-B A-D A-S'),
    ...(withN ? [Y.face(['A', 'D', M, N], 'c')] : []),
    ...Y.arrow('A', 'B', 'a', '\\u{u}', -1), ...Y.arrow('A', 'D', 'c', '\\u{v}'), ...Y.arrow('A', 'S', 'e', '\\u{w}', withN ? -1 : 1),
    Y.dot(M, 'b'), tag(M, 'M', 0.28, 0.12), ...(withN ? [Y.seg(N, M, { color: 'b' }), Y.seg('A', N, { color: 'd' }), Y.dot(N, 'd'), tag(N, 'N', -0.3, 0.05, 'd')] : []),
  ];
};

export default {
  draw: {
    draw1: ({ m }) => draw(m, true),
  },
  read: {
    read1: ({ m }) => [r`$@SM=${m}\,@SC$, $\quad @SN=${m}\,@SB$`],
  },
} satisfies GuideBehaviors;
