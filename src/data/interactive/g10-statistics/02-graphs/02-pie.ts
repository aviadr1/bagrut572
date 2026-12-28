import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
const r = String.raw;
const at = (deg: number, k = 1): XY => [k * Math.sin((deg * Math.PI) / 180), k * Math.cos((deg * Math.PI) / 180)];
const slice = (a: number, b: number, color: 'a' | 'b' | 'c' | 'd', text = '', k = 0.62): Mark[] => [
  { m: 'poly', pts: [[0, 0], ...Array.from({ length: 41 }, (_, i) => at(a + ((b - a) * i) / 40))], close: true, fill: true, color },
  ...(text ? [{ m: 'text', at: at((a + b) / 2, k), text, color, dy: 5, size: 16 } as Mark] : []),
];

export default {
  draw: {
    draw1: ({ d }) => [...(d! > 0 ? slice(0, d!, 'b', d! >= 40 ? 'שחייה' : '') : []), ...slice(d!, 360, 'a', 'אחר')],
  },
  read: {
    read1: ({ d }) => [r`החלק מהעיגול: $\frac{${d}}{360}$`],
  },
  format: {
    format1: (v) => r`${v}^\circ`,
  },
} satisfies GuideBehaviors;
