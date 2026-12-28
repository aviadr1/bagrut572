import { type GuideBehaviors, asPosition, curveOf } from '../../decode.ts';
import { asWidget, segment, still } from '../../../topics/g10-extremum/scenes';
const scene = segment({ tex: '2x+8', f: (x) => 2 * x + 8 }, { tex: 'x^2', f: (x) => x * x }, [-2, 4], { x: [-3, 5], y: [-2, 19] }, 0.5);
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
  predicate: {
    predicate1: ({ t }) => Math.abs(t - 1) <= 0.5,
  },
  curve: {
    curve1: curveOf((still(scene, 2)).draw[0]),
    curve2: curveOf((still(scene, 2)).draw[1]),
  },
} satisfies GuideBehaviors;
