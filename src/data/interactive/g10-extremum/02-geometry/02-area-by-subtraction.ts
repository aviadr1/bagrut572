import { type GuideBehaviors } from '../../decode.ts';
import { asWidget, corner } from '../../../topics/g10-extremum/scenes';
const widget1 = asWidget(corner(6, 6));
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
} satisfies GuideBehaviors;
