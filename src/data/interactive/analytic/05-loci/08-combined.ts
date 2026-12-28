import { type GuideBehaviors } from '../../decode.ts';

export default {
  draw: {
    draw1: ({ x }) => [{ m: 'ring', at: [-5, 0], r: 26, color: 'a' }, { m: 'ring', at: [x, 0], r: Math.max(Math.abs(x - 5), 0.1), color: 'b', fill: true }, { m: 'dot', at: [-5, 0], label: 'K' }, { m: 'dot', at: [5, 0], label: 'B', color: 'c' }],
  },
  predicate: {
    predicate1: ({ x }) => Math.abs(x) === 13,
    predicate2: ({ x }) => Math.abs(x) < 13,
  },
} satisfies GuideBehaviors;
