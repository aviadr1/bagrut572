import { type GuideBehaviors } from '../../decode.ts';
const g = (x: number) => Math.exp(x) - 3;

export default {
  curve: {
    curve5: g,
    curve1: (x) => Math.exp(x) + Math.exp(-x) - 4,
    curve2: (x) => (Math.exp(x) - Math.exp(-x)) / 2,
    curve3: (x) => Math.exp(x),
    curve4: (x) => (x > 0 ? Math.abs(Math.log(x) - 2) : NaN),
  },
  read: {
    read1: ({ x, y }) => [`$B(${x},${y})$`],
  },
} satisfies GuideBehaviors;
