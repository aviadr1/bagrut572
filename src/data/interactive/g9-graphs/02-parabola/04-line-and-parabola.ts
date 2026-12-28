import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;

export default {
  curve: {
    curve1: (x) => x * x - 2 * x - 3,
    curve2: (x) => x + 1,
  },
  draw: {
    draw1: ({ t }) => [
          { m: 'fn', f: (x) => x * x - 2 * x - 3, from: -2, to: 6, color: 'a' },
          { m: 'fn', f: (x) => 2 * x + 2, from: -2, to: 6, color: 'b' },
          { m: 'seg', a: [t, t * t - 2 * t - 3], b: [t, 2 * t + 2], color: 'c', width: 3 },
        ],
  },
  read: {
    read1: ({ t }) => [r`$x=${t}$, אורך הקטע $d=${Math.round((-(t * t) + 4 * t + 5) * 100) / 100}$`],
  },
  position: {
    position1: ({ t }) => 2 * t + 2,
  },
  predicate: {
    predicate1: ({ t }) => t === 1.5 || t === 2.5,
    predicate2: ({ t }) => t === -1 || t === 5,
  },
} satisfies GuideBehaviors;
