import { type GuideBehaviors } from '../../decode.ts';
import { asWidget, twoNumbers } from '../../../topics/g10-extremum/scenes';
const widget2 = asWidget(twoNumbers(12, 'product'));
export default {
  draw: {
    draw1: widget2.draw,
  },
  read: {
    read1: widget2.read!,
  },
  format: {
    format1: widget2.params[0].show!,
  },
  predicate: {
    predicate1: ({ x }) => Math.abs(x - 6) <= 1,
  },
} satisfies GuideBehaviors;
