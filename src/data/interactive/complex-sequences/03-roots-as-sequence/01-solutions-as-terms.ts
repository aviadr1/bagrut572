import { type GuideBehaviors } from '../../decode.ts';
import { at, terms } from '../_kit';
const r = String.raw;
const spot = (t: number, text: string) => [{ m: 'dot' as const, at: at([2, t]), hollow: true, r: 9, color: 'c' as const }, { m: 'text' as const, at: at([2.45, t]), text, color: 'c' as const }];

export default {
  draw: {
    draw1: ({ n }) => [{ m: 'ring', at: [0, 0], r: 2, dash: true }, ...spot(15, 'a_1'), ...spot(87, 'a_3'), ...terms([2, 15], [1, 360 / n], n, { labels: [2], mark: [3], path: false, rays: [3] })],
  },
  read: {
    read1: ({ n }) => [r`$\arg q=\dfrac{360^\circ}{${n}}${360 % n ? '\\approx' : '='}${Number((360 / n).toFixed(1))}^\circ$`],
  },
} satisfies GuideBehaviors;
