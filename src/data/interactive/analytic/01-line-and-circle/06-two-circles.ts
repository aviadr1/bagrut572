import { type GuideBehaviors } from '../../decode.ts';

export default {
  draw: {
    draw1: ({ d }) => [{ m: 'ring', at: [0, 0], r: 4, color: 'a', fill: true }, { m: 'ring', at: [d, 0], r: 2, color: 'b', fill: true }, { m: 'seg', a: [0, 0], b: [d, 0], color: 'c', dash: true }, { m: 'dot', at: [0, 0], label: 'K' }],
  },
  predicate: {
    predicate1: ({ d }) => d === 6 || d === 2,
  },
} satisfies GuideBehaviors;
