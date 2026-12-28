import { type GuideBehaviors, asPosition } from '../../decode.ts';
import { asWidget, fence } from '../../../topics/g10-extremum/scenes';
const widget1 = asWidget(fence(28, 2, 2));
const widget4 = asWidget(fence(28, 2, 1));
export default {
  draw: {
    draw1: widget1.draw,
    draw2: widget4.draw,
  },
  read: {
    read1: widget1.read!,
    read2: widget4.read!,
  },
  format: {
    format1: widget1.params[0].show!,
    format2: widget4.params[0].show!,
  },
  position: {
    position1: asPosition(widget1.drag![0].x!),
    position2: asPosition(widget4.drag![0].x!),
  },
} satisfies GuideBehaviors;
