import { type GuideBehaviors } from '../../decode.ts';
import { type Color, type Mark } from '../../types';
const r = String.raw;
const line = (v: number[], color: Color = 'a', show = false): Mark[] => [
  ...v.slice(1).map((y, i): Mark => ({ m: 'seg', a: [i + 1, v[i]!], b: [i + 2, y], color, width: 2.5 })),
  ...v.map((y, i): Mark => ({ m: 'dot', at: [i + 1, y], color, r: 4.5 })),
  ...(show ? v.map((y, i): Mark => ({ m: 'text', at: [i + 1, y], text: String(y), dy: -11, size: 15, color })) : []),
];
const base = (names: string[], lo: number): Mark[] => [{ m: 'seg', a: [0.6, lo], b: [names.length + 0.4, lo], color: 'muted', width: 1.5 }, ...names.map((t, i): Mark => ({ m: 'text', at: [i + 1, lo], text: t, dy: 19, size: 15, color: 'muted' }))];
const DAYS = ['א', 'ב', 'ג', 'ד', 'ה'];

export default {
  draw: {
    draw1: ({ y }) => [...base(DAYS, 8), ...line([10, 14, 20, 26], 'a', true), { m: 'seg', a: [4, 26], b: [5, y!], color: 'b', width: 2.5 }],
  },
  read: {
    read1: ({ y }) => [r`יום ד: $26$, יום ה: $${y}$`],
  },
} satisfies GuideBehaviors;
