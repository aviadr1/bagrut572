import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;

export default {
  draw: {
    draw1: s => { const d = 9 - s.c; return [{ m: 'fn', f: x => x * x - 6 * x + s.c, color: 'a' }, ...(d >= 0 ? [{ m: 'dot' as const, at: [3 - Math.sqrt(d), 0] as [number, number], color: 'c' as const }, { m: 'dot' as const, at: [3 + Math.sqrt(d), 0] as [number, number], color: 'c' as const }] : [])]; },
  },
  read: {
    read1: s => [r`נקודות משותפות עם ציר $x$: $${s.c < 9 ? 2 : s.c === 9 ? 1 : 0}$`],
  },
  predicate: {
    predicate1: s => s.c === 9,
    predicate2: s => s.c < 9,
    predicate3: s => s.c > 9,
  },
} satisfies GuideBehaviors;
