import { type GuideBehaviors, asPosition, curveOf } from '../../decode.ts';
import { asWidget, nearest, still } from '../../../topics/g10-extremum/scenes';
const scene = nearest(6.5, 14, 0.5);
const widget1 = asWidget(scene);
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
  curve: {
    curve1: curveOf((still(scene, 3)).draw[0]),
  },
} satisfies GuideBehaviors;
