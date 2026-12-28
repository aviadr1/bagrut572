import { type GuideBehaviors, asPosition, curveOf } from '../../decode.ts';
import { asWidget, still, underRoot } from '../../../topics/g10-extremum/scenes';
const widget1 = asWidget(underRoot(27));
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
  predicate: {
    predicate1: ({ t }) => Math.abs(t - 9) <= 1,
  },
  curve: {
    curve1: curveOf((still(underRoot(27), 6)).draw[0]),
  },
} satisfies GuideBehaviors;
