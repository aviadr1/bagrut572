import { type GuideBehaviors } from '../../decode.ts';
import { asWidget, profit } from '../../../topics/g10-extremum/scenes';
const widget4 = asWidget(profit({ gain: 30, count: 70, a: 2, b: -2, max: 35 }));
export default {
  draw: {
    draw1: widget4.draw,
  },
  read: {
    read1: widget4.read!,
  },
  format: {
    format1: widget4.params[0].show!,
  },
  predicate: {
    predicate1: ({ x }) => Math.abs(x - 10) <= 2,
  },
} satisfies GuideBehaviors;
