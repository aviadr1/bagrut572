import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
import { alg, mul, vec } from '../kit';
const r = String.raw;
const direction = (p: XY): Mark[] => { const l = Math.hypot(...p); return l ? [{ m: 'arrow', a: [0, 0], b: [(2.2 * p[0]) / l, (2.2 * p[1]) / l], color: 'c', dash: true }] : []; };

export default {
  draw: {
    draw1: ({ a, b }) => [...vec([3, 2], 'a', 'z'), { m: 'arrow', a: [0, 0], b: [a, b], color: 'b' }, ...direction(mul([3, 2], [a, b]))],
    draw2: ({ a, b }) => [...vec([1, 3], 'a', 'z'), { m: 'arrow', a: [0, 0], b: [a, b], color: 'b' }],
  },
  read: {
    read1: ({ a, b }) => [r`$(3+2i)(${alg(a, b)})=${alg(...mul([3, 2], [a, b]))}$`],
    read2: ({ a, b }) => [`$p=${alg(a, b)}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => (a !== 0 || b !== 0) && 3 * b + 2 * a === 0,
    predicate2: ({ a, b }) => a * b > 0,
    predicate3: ({ a, b }) => a * b < 0,
    predicate4: ({ a, b }) => a + 3 * b === 0 && (a !== 0 || b !== 0),
  },
} satisfies GuideBehaviors;
