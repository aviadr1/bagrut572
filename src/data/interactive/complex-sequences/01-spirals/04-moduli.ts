import { type GuideBehaviors } from '../../decode.ts';
import { at, deg, nice, term, terms } from '../_kit';
const r = String.raw;
const slow: [number, number] = [0.8, 40], start: [number, number] = [50, 20];

export default {
  draw: {
    draw1: ({ p, t }) => [{ m: 'ring', at: [0, 0], r: 6.75, color: 'c', dash: true }, ...terms([2, 0], [p, t], 4, { rays: [4], mark: [4] })],
    draw2: ({ n }) => [{ m: 'ring', at: [0, 0], r: 10, color: 'c', fill: true }, ...terms(start, slow, n, { labels: [], mark: [n] }), { m: 'arrow', a: [0, 0], b: at(term(start, slow, n)), color: 'b', width: 2 }],
  },
  read: {
    read1: ({ p }) => [r`$|a_4|=2\cdot${p}^3\approx${nice(2 * p ** 3)}$`],
    read2: ({ n }) => [r`$|a_{${n}}|=50\cdot0.8^{${n - 1}}$`],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
