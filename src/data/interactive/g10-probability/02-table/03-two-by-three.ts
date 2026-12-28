import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const strip = (a: number, b: number): Mark[] => {
  const c = 48 - a - b, part = (from: number, to: number, color: 'a' | 'b' | 'd', name: string): Mark[] => (to > from ? [{ m: 'poly', pts: [[from, 0], [to, 0], [to, 6], [from, 6]], close: true, fill: true, color }, { m: 'text', at: [(from + to) / 2, 8.6], text: name, color }, { m: 'text', at: [(from + to) / 2, 3], text: String(to - from), dy: 5 }] : []);
  return [{ m: 'poly', pts: [[0, 0], [48, 0], [48, 6], [0, 6]], close: true, color: 'muted' }, ...part(0, a, 'a', 'שחמט'), ...part(a, a + b, 'b', 'ריקוד'), ...(c > 0 ? part(a + b, 48, 'd', 'גינון') : [])];
};

export default {
  draw: {
    draw1: ({ a, b }) => strip(a, b),
  },
  read: {
    read1: ({ a, b }) => [r`גינון: $48-${a}-${b}=${48 - a - b}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => b < 48 - a - b,
  },
} satisfies GuideBehaviors;
