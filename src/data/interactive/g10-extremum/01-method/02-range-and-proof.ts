import { type GuideBehaviors } from '../../decode.ts';
import { asWidget, twoSquares } from '../../../topics/g10-extremum/scenes';
const widget1 = asWidget(twoSquares(4));
export default {
  draw: {
    draw1: widget1.draw,
  },
  read: {
    read1: widget1.read!,
  },
  format: {
    format1: widget1.params[0].show!,
  },
  predicate: {
    predicate1: ({ x }) => x === 0 || x === 4,
    predicate2: ({ x }) => Math.abs(x - 2) < 0.5,
  },
} satisfies GuideBehaviors;
