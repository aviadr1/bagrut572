import { type GuideBehaviors } from '../../decode.ts';
import { polar, type Mark } from '../../types';
const r = String.raw;
const n2 = (v: number) => String(Math.round(v * 100) / 100);
const tri = (deg: number, c: number): Mark[] => {
  const [x, y] = polar(c, deg);
  return [
    { m: 'poly', pts: [[0, 0], [x, 0], [x, y]], close: true, fill: true, color: 'a' },
    { m: 'seg', a: [x, 0], b: [x, y], color: 'b', width: 3.5 },
    { m: 'poly', pts: [[x - 0.35, 0], [x - 0.35, 0.35], [x, 0.35]], color: 'muted' },
    { m: 'arc', at: [0, 0], from: 0, to: deg, color: 'd' },
  ];
};

export default {
  draw: {
    draw1: ({ c }) => tri(35, c),
  },
  read: {
    read1: ({ c }) => [r`הניצב: $${n2(polar(c, 35)[1])}$, היתר: $${c}$`, r`הניצב חלקי היתר: $\dfrac{${n2(polar(c, 35)[1])}}{${c}}\approx0.574$`],
  },
} satisfies GuideBehaviors;
