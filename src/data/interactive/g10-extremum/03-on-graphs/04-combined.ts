import { type GuideBehaviors, asPosition, curveOf } from '../../decode.ts';
import { asWidget, segment, still } from '../../../topics/g10-extremum/scenes';
const scene = segment({ tex: '-x^2+7x', f: (x) => -x * x + 7 * x }, { tex: 'x', f: (x) => x }, [0, 6], { x: [-1, 7.6], y: [-2, 14] }, 0.5);
const widget2 = asWidget(scene);
export default {
  curve: {
    curve1: curveOf((still(scene, 2)).draw[0]),
    curve2: curveOf((still(scene, 2)).draw[1]),
    curve3: curveOf(still(scene, 3).draw[0]),
    curve4: curveOf(still(scene, 3).draw[1]),
    curve5: x => x + 9,
    curve6: curveOf(still(scene, 4).draw[0]),
    curve7: curveOf(still(scene, 4).draw[1]),
  },
  draw: {
    draw1: widget2.draw,
  },
  read: {
    read1: widget2.read!,
  },
  format: {
    format1: widget2.params[0].show!,
  },
  position: {
    position1: asPosition(widget2.drag![0].y!),
  },
} satisfies GuideBehaviors;
