import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f3 = (v: number) => Math.round(v * 1000) / 1000;

export default {
  draw: {
    draw1: ({ x }) => { const y = 2 * Math.sqrt(x!), m = 1 / Math.sqrt(x!); return [{ m: 'fn', f: (t) => 2 * Math.sqrt(t), from: 0, color: 'a' }, { m: 'fn', f: (t) => t / 2 - 1, color: 'c', dash: true }, { m: 'fn', f: (t) => m * (t - x!) + y, color: 'b' }, { m: 'dot', at: [x!, y], color: 'b' }] as Mark[]; },
  },
  read: {
    read1: ({ x }) => [r`שיפוע המשיק: $${f3(1 / Math.sqrt(x!))}$`],
  },
} satisfies GuideBehaviors;
