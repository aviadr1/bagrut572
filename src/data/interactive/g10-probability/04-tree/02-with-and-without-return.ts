import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const row = (red: number, blue: number): Mark[] => Array.from({ length: red + blue }, (_, i): Mark => ({ m: 'dot', at: [1 + (i % 7), 2 - Math.floor(i / 7)], r: 11, color: i < red ? 'b' : 'a', hollow: i === 0 }));

export default {
  draw: {
    draw1: ({ a, b }) => row(a, b),
  },
  read: {
    read1: ({ a, b }) => [r`נשארו $${a - 1}$ אדומים מתוך $${a + b - 1}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => 3 * (a - 1) === a + b - 1,
    predicate2: ({ a, b }) => a + b === 10,
  },
} satisfies GuideBehaviors;
