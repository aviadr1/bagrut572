import { type GuideBehaviors } from '../../decode.ts';
import { type Color, type Mark } from '../../types';
const r = String.raw;
const V = [2, 3, 3, 4, 4, 5, 6, 6, 7, 8, 8, 9, 9, 9, 10, 11, 11, 12, 12, 13, 13, 14, 15, 15, 16, 17, 17, 18, 19, 20, 20, 22, 22, 23, 24, 26, 26, 28, 31, 35];
const wall = (lit: (i: number) => Color | undefined): Mark[] => V.flatMap((v, i): Mark[] => {
  const x = i % 10, y = 3 - Math.floor(i / 10), c = lit(i);
  return [{ m: 'poly', pts: [[x + 0.05, y - 0.42], [x + 0.95, y - 0.42], [x + 0.95, y + 0.42], [x + 0.05, y + 0.42]], close: true, fill: !!c, color: c ?? 'muted' }, { m: 'text', at: [x + 0.5, y], text: String(v), dy: 5, size: 15 }];
});

export default {
  draw: {
    draw1: ({ k }) => wall((i) => (i < k! ? 'b' : undefined)),
  },
  read: {
    read1: ({ k }) => [r`צבועים $${k}$ מתוך $40$`],
  },
} satisfies GuideBehaviors;
