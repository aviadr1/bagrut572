import { type GuideBehaviors } from '../../decode.ts';
const small = (m: number, b: number) => (x: number) => m * x + b;

export default {
  read: {
    read1: ({ x, y }) => [`$1\\cdot${x}+2\\cdot${y}=${x + 2 * y}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => x + 2 * y === 8 && x > 0 && y > 0,
    predicate2: ({ x, y }) => x + 2 * y === 8,
    predicate3: ({ x, y }) => x + 2 * y > 8,
  },
  curve: {
    curve1: small(1, -2),
    curve2: small(-1, -2),
    curve3: small(-1, 2),
    curve4: small(0.5, 2),
  },
} satisfies GuideBehaviors;
