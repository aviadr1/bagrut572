import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const area = (g: number, q: number): Mark[] => {
  const x = 100 - g;
  return [
    { m: 'poly', pts: [[0, 0], [100, 0], [100, 100], [0, 100]], close: true, color: 'muted' },
    { m: 'poly', pts: [[x, 0], [100, 0], [100, 100], [x, 100]], close: true, fill: true, color: 'a' },
    { m: 'poly', pts: [[x, 0], [100, 0], [100, q], [x, q]], close: true, fill: true, color: 'b' },
    { m: 'text', at: [x + g / 2, 106], text: `${g}%`, color: 'a' }, { m: 'text', at: [109, q / 2], text: `${q}%`, color: 'b' },
  ];
};

export default {
  draw: {
    draw1: ({ g, q }) => area(g, q),
  },
  read: {
    read1: ({ g, q }) => [r`ילדים עם מנוי מתוך הכול: $${(g * q) / 100}\%$`],
  },
  predicate: {
    predicate1: ({ q }) => q === 25 || q === 30,
  },
} satisfies GuideBehaviors;
