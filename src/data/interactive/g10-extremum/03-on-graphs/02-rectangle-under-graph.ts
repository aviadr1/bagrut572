import { type GuideBehaviors, asPosition, curveOf } from '../../decode.ts';
import { asWidget, still, underParabola } from '../../../topics/g10-extremum/scenes';
const widget1 = asWidget(underParabola(12, 0.25));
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
    predicate1: ({ t }) => Math.abs(t - 2) <= 0.5,
  },
  curve: {
    curve1: curveOf((still(underParabola(12), 1.5)).draw[0]),
  },
} satisfies GuideBehaviors;
