import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f3 = (v: number) => Math.round(v * 1000) / 1000;

export default {
  curve: {
    curve1: Math.sqrt,
  },
  draw: {
    draw1: ({ x }) => { const y = Math.sqrt(x! - 1), m = 1 / (2 * y); return [{ m: 'fn', f: (t) => Math.sqrt(t - 1), from: 1, color: 'a' }, { m: 'fn', f: (t) => m * (t - x!) + y, color: 'b' }, { m: 'dot', at: [x!, y], color: 'b' }] as Mark[]; },
  },
  read: {
    read1: ({ x }) => [r`השיפוע: $${f3(1 / (2 * Math.sqrt(x! - 1)))}$`],
  },
} satisfies GuideBehaviors;
