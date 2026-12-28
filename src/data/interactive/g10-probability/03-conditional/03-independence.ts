import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const columns = (g: number, b: number): Mark[] => [
  { m: 'poly', pts: [[10, 0], [30, 0], [30, 100], [10, 100]], close: true, color: 'muted' }, { m: 'poly', pts: [[0, 0], [10, 0], [10, 100], [0, 100]], close: true, color: 'muted' },
  { m: 'poly', pts: [[10, 0], [30, 0], [30, g * 5], [10, g * 5]], close: true, fill: true, color: 'a' }, { m: 'poly', pts: [[0, 0], [10, 0], [10, b * 10], [0, b * 10]], close: true, fill: true, color: 'b' },
  { m: 'text', at: [20, 105], text: 'בנות: 20', color: 'a' }, { m: 'text', at: [5, 105], text: 'בנים: 10', color: 'b' },
];

export default {
  draw: {
    draw1: ({ g, b }) => columns(g, b),
  },
  read: {
    read1: ({ g, b }) => [r`מתוך הבנות: $\frac{${g}}{20}=${g / 20}$, $\quad$ מתוך הבנים: $\frac{${b}}{10}=${b / 10}$`],
  },
} satisfies GuideBehaviors;
