import { type GuideBehaviors } from '../../decode.ts';
import { at } from '../_kit';
const tri = [90, 210, 330].map((t) => at([1.5, t]));

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'poly', pts: tri, close: true, dash: true, color: 'muted' }, { m: 'poly', pts: tri.map(([u, v]): [number, number] => [u + x, v + y]), close: true, fill: true, color: 'a' }],
  },
} satisfies GuideBehaviors;
