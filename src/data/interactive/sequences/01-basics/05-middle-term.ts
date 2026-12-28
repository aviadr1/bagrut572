import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;

export default {
  draw: {
    draw1: ({ x }) => [
          { m: 'poly', pts: [[0, 0], [12, 0], [12, 3], [0, 3]], close: true, fill: true, color: 'b' },
          { m: 'poly', pts: [[14, 0], [14 + x, 0], [14 + x, x], [14, x]], close: true, fill: true, color: 'a' },
          { m: 'text', at: [6, 1.1], text: '3 · 12' }, { m: 'text', at: [14 + x / 2, x / 2 - 0.4], text: 'x^2' },
        ],
  },
  read: {
    read1: ({ x }) => [r`שטח הריבוע: $x^2=${x * x}$`],
  },
} satisfies GuideBehaviors;
