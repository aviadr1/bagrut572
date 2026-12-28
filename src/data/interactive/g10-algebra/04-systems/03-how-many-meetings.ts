import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;

export default {
  draw: {
    draw1: s => { const d = 1 + s.k; return [{ m: 'fn', f: x => x * x, color: 'a' }, { m: 'fn', f: x => 2 * x + s.k, color: 'b' }, ...(d >= 0 ? [1 - Math.sqrt(d), 1 + Math.sqrt(d)].map(x => ({ m: 'dot' as const, at: [x, x * x] as [number, number], color: 'c' as const })) : [])]; },
  },
  read: {
    read1: s => [r`נקודות משותפות: $${s.k > -1 ? 2 : s.k === -1 ? 1 : 0}$`],
  },
  predicate: {
    predicate1: s => s.k === -1,
    predicate2: s => s.k > -1,
    predicate3: s => s.k < -1,
  },
} satisfies GuideBehaviors;
