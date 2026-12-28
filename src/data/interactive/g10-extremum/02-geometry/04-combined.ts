import { type GuideBehaviors, asPosition } from '../../decode.ts';
import { asWidget, rhombus } from '../../../topics/g10-extremum/scenes';
const widget1 = asWidget(rhombus(16));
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
    position1: asPosition(widget1.drag![0].x!),
  },
  set: {
    set1: widget1.drag![0].set!,
  },
} satisfies GuideBehaviors;
