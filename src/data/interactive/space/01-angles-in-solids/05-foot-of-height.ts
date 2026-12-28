import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type State, type XY } from '../../types';
import { num } from '../solid';
const r = String.raw;
const gap = (a: XY, b: XY) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const A: XY = [-8, -4], B: XY = [8, -4], C: XY = [4, 4], O = ({ x, y }: State): XY => [x, y];
const names = (a: XY, b: XY, c: XY, n: string[]): Mark[] => [
  { m: 'poly', pts: [a, b, c], close: true, color: 'fg' },
  { m: 'text', at: [a[0] - 0.7, a[1] - 0.9], text: n[0] }, { m: 'text', at: [b[0] + 0.7, b[1] - 0.9], text: n[1] }, { m: 'text', at: [c[0], c[1] + 0.6], text: n[2] },
];
const C2: XY = [-7.5, -4], A2: XY = [7.5, -4], B2: XY = [-7.5, 4];
const sides = ({ x, y }: State) => { const u = x + 7.5, v = y + 4; return { bc: u, ac: v, ab: (120 - 8 * u - 15 * v) / 17 }; };
const slope = (d: number) => (d <= 0 ? 90 : (Math.atan(3 / d) * 180) / Math.PI);

export default {
  draw: {
    draw1: (s) => [...names(A, B, C, ['A', 'B', 'C']), ...[A, B, C].map((p): Mark => ({ m: 'seg', a: O(s), b: p, color: 'a' }))],
    draw2: (s) => { const d = sides(s).ab; return [...names(C2, A2, B2, ['C', 'A', 'B']), ...([[-7.5, s.y], [s.x, -4], [s.x + (d * 8) / 17, s.y + (d * 15) / 17]] as XY[]).map((q): Mark => ({ m: 'seg', a: O(s), b: q, color: 'a' }))]; },
  },
  read: {
    read1: (s) => [r`$SA=${num(Math.hypot(4, gap(O(s), A)), 2)}$, $SB=${num(Math.hypot(4, gap(O(s), B)), 2)}$, $SC=${num(Math.hypot(4, gap(O(s), C)), 2)}$`],
    read2: (s) => { const { bc, ac, ab } = sides(s); return ab <= 0 ? [r`$O$ מחוץ למשולש. החזירו אותה פנימה.`] : [r`הפאה $SAC$: $${num(slope(ac))}^\circ$`, r`הפאה $SBC$: $${num(slope(bc))}^\circ$`, r`הפאה $SAB$: $${num(slope(ab))}^\circ$`]; },
  },
  predicate: {
    predicate1: (s) => sides(s).ab <= 0,
    predicate2: (s) => sides(s).bc === sides(s).ac,
  },
} satisfies GuideBehaviors;
