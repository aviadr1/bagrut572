import { type GuideBehaviors, asPosition } from '../../decode.ts';
import { asWidget, rootDown } from '../../../topics/g10-extremum/scenes';
const widget1 = asWidget(rootDown(3, 0.25));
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
  position: {
    position1: asPosition(widget1.drag![0].y!),
  },
} satisfies GuideBehaviors;
