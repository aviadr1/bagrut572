import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { box, go, mid, r, scene, type P3 } from '../scene';
const Bx = box(3.4, 4, 3), K = mid(Bx.A, Bx.B);
const S = scene(Bx, -32, 18);
const nm = (p: P3, t: string, dx: number, dy: number, color: 'a' | 'b' | 'c' | 'd' | 'e' = 'b'): Mark => ({ m: 'text', at: [S.at(p)[0] + dx, S.at(p)[1] + dy], text: t, color });
const body: Mark[] = [...S.edges("A-B B-C A-A' B-B' C-C' A'-B' B'-C' C'-D' D'-A'"), ...S.edges("A-D C-D D-D'", { dash: true }), ...S.names("A B C D A' B' C' D'")];
const plane: Mark[] = [S.face([K, 'D', "A'"], 'c'), S.dot(K, 'c'), nm(K, 'K', 0, -0.4, 'c')];
const kd: P3 = [Bx.D[0] - K[0], Bx.D[1] - K[1], Bx.D[2] - K[2]], ka: P3 = [Bx["A'"][0] - K[0], Bx["A'"][1] - K[1], Bx["A'"][2] - K[2]];
const Q = mid(Bx.D, Bx["A'"]);

export default {
  draw: {
    draw1: ({ s, r: q }) => { const a = go(K, [s, kd]), e = go(a, [q, ka]); return [...body, ...plane, { m: 'dot', at: S.at(Q), color: 'd', r: 8, hollow: true }, nm(Q, 'Q', 0.32, 0.12, 'd'), ...(s ? S.arrow(K, a, 'a') : []), ...(q ? S.arrow(a, e, 'e') : []), S.dot(e, 'b', 6)]; },
  },
  read: {
    read1: ({ s, r: q }) => [r`$@KP=${s}\,@KD+${q}\,@KA'$`],
  },
  predicate: {
    predicate1: ({ s, r: q }) => s === 0.5 && q === 0.5,
    predicate2: ({ r: q }) => q === 0,
    predicate3: ({ s, r: q }) => s + q > 1,
    predicate4: ({ s, r: q }) => s !== q,
  },
} satisfies GuideBehaviors;
