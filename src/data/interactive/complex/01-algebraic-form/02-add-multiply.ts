import { type GuideBehaviors } from '../../decode.ts';
import { alg, vec } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ a, b }) => [
          { m: 'ring', at: [1, 3], r: 0.4, color: 'c' }, ...vec([-2, 1], 'a', 'z'), { m: 'arrow', a: [0, 0], b: [a, b], color: 'b' },
          { m: 'seg', a: [-2, 1], b: [a - 2, b + 1], color: 'b', dash: true }, { m: 'dot', at: [a - 2, b + 1], color: 'c', label: 'z+w' },
        ],
    draw2: ({ a, b }) => [...vec([3, 2], 'a', 'z'), { m: 'arrow', a: [0, 0], b: [a, b], color: 'b' }],
  },
  read: {
    read1: ({ a, b }) => [r`$(-2+i)+(${alg(a, b)})=${alg(a - 2, b + 1)}$`],
    read2: ({ a, b }) => [`$p=${alg(a, b)}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => 3 * a + 2 * b === 0 && (a !== 0 || b !== 0),
  },
} satisfies GuideBehaviors;
