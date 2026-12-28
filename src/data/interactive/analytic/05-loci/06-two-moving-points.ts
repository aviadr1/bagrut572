import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const other = (s: number) => Math.sqrt(100 - s * s);

export default {
  draw: {
    draw1: ({ s }) => [{ m: 'poly', pts: Array.from({ length: 41 }, (_, i): XY => { const u = (s * i) / 40; return [0.8 * u, 0.2 * other(u)]; }), color: 'b' }, { m: 'seg', a: [s, 0], b: [0, other(s)], color: 'a', width: 4 }, { m: 'dot', at: [s, 0], label: 'A' }, { m: 'dot', at: [0, other(s)], label: 'B' }, { m: 'dot', at: [0.8 * s, 0.2 * other(s)], label: 'P', color: 'b' }],
  },
  read: {
    read1: ({ s }) => [r`הגובה של $P$: $${Math.round(20 * other(s)) / 100}$`],
  },
} satisfies GuideBehaviors;
