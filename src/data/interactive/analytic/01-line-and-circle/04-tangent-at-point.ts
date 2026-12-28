import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const K: XY = [-1, 1], T: XY = [3, 3];
const again = (m: number): XY => { const t = (-2 * (4 + 2 * m)) / (1 + m * m); return [3 + t, 3 + m * t]; };
const angle = (m: number) => Math.round((Math.acos(Math.abs(4 + 2 * m) / Math.sqrt(20 * (1 + m * m))) * 180) / Math.PI);

export default {
  draw: {
    draw1: ({ m }) => [{ m: 'ring', at: K, r: Math.sqrt(20), color: 'a' }, { m: 'seg', a: K, b: T, color: 'c', width: 3 }, { m: 'fn', f: (x) => 3 + m * (x - 3), color: 'b' }, { m: 'dot', at: again(m), color: 'b', hollow: true }, { m: 'dot', at: K, label: 'K' }, { m: 'dot', at: T, label: 'T' }],
  },
  read: {
    read1: ({ m }) => [r`הזווית בין הישר לרדיוס $KT$: $${angle(m)}^\circ$`],
  },
  curve: {
    curve1: (x) => 3 * x + 12,
    curve2: (x) => 3 * x - 8,
  },
} satisfies GuideBehaviors;
