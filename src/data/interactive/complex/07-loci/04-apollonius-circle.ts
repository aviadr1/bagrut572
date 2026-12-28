import { type GuideBehaviors } from '../../decode.ts';
import { alg, dot, line } from '../kit';
const r = String.raw;
const q = (x: number, y: number) => Math.hypot(x - 5, y) / Math.hypot(x + 1, y);

export default {
  draw: {
    draw1: ({ x, y }) => [line([x, y], [5, 0], 'a', false), line([x, y], [-1, 0], 'c', false), dot([5, 0], 'a', '5'), dot([-1, 0], 'c', '−1')],
  },
  read: {
    read1: ({ x, y }) => [r`$z=${alg(x, y)}$`, x === -1 && y === 0 ? r`$|z+1|=0$` : r`$\dfrac{|z-5|}{|z+1|}=${Math.round(q(x, y) * 100) / 100}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => y > 0 && Math.abs(q(x, y) - 2) < 1e-9,
    predicate2: ({ x, y }) => y === 0 && (x === 1 || x === -7),
    predicate3: ({ x, y }) => q(x, y) < 2,
  },
} satisfies GuideBehaviors;
