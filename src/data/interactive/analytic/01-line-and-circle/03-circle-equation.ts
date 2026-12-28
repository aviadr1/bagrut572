import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;
const d2 = (x: number, y: number) => (x - 1) ** 2 + (y - 1) ** 2;

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'seg', a: [1, 1], b: [x, 1], color: 'c', dash: true }, { m: 'seg', a: [x, 1], b: [x, y], color: 'c', dash: true }, { m: 'seg', a: [1, 1], b: [x, y], color: 'b', width: 3 }, { m: 'dot', at: [1, 1], label: 'K' }],
  },
  read: {
    read1: ({ x, y }) => [r`$(x-1)^2=${(x - 1) ** 2},\;(y-1)^2=${(y - 1) ** 2}$`, r`הסכום: $${d2(x, y)}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => d2(x, y) === 25 && x !== 1 && y !== 1,
    predicate2: ({ x, y }) => d2(x, y) === 25,
    predicate3: ({ x, y }) => Math.abs(x - 1) + Math.abs(y - 1) === 5,
    predicate4: ({ x, y }) => d2(x, y) < 25,
  },
} satisfies GuideBehaviors;
