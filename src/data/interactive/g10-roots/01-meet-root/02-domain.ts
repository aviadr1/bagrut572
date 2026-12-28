import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;
const f2 = (v: number) => Math.round(v * 100) / 100;

export default {
  draw: {
    draw1: ({ x }) => [
          { m: 'fn', f: (t) => 6 - 2 * t, color: 'muted', dash: true }, { m: 'fn', f: (t) => Math.sqrt(6 - 2 * t), to: 3, color: 'a' },
          { m: 'dot', at: [x!, 6 - 2 * x!], color: 'b' }, ...(x! <= 3 ? [{ m: 'dot' as const, at: [x!, Math.sqrt(6 - 2 * x!)] as [number, number], color: 'a' as const }] : []),
        ],
  },
  read: {
    read1: ({ x }) => [r`מתחת לשורש: $${6 - 2 * x!}$`, x! <= 3 ? r`יוצא $${f2(Math.sqrt(6 - 2 * x!))}$` : 'אין ערך לשורש'],
  },
  curve: {
    curve1: (x) => x * x - 6 * x + 8,
  },
} satisfies GuideBehaviors;
