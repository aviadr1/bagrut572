import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f2 = (v: number) => Math.round(v * 100) / 100;

export default {
  curve: {
    curve1: (x) => Math.sqrt(x * x - 5 * x + 4),
  },
  draw: {
    draw1: ({ k }) => { const h = 25 - k! * k!; const q = h < 0 ? [] : h === 0 ? [0] : [-Math.sqrt(h), Math.sqrt(h)]; return [{ m: 'fn', f: (x) => Math.sqrt(16 - 6 * x - x * x), from: -8, to: 2, color: 'a' }, { m: 'seg', a: [-9.5, k!], b: [4, k!], color: 'b' }, ...q.map((t) => ({ m: 'dot', at: [t - 3, k!], color: 'c' }) as Mark)] as Mark[]; },
  },
  read: {
    read1: ({ k }) => [r`$k=${f2(k!)}$`],
  },
} satisfies GuideBehaviors;
