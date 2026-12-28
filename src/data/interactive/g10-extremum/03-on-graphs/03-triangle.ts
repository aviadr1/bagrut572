import { type GuideBehaviors, asPosition, curveOf } from '../../decode.ts';
import { asWidget, still, triangle } from '../../../topics/g10-extremum/scenes';
const f8 = { tex: '8x-x^2', f: (x: number) => 8 * x - x * x }, f6 = { tex: '6x-x^2', f: (x: number) => 6 * x - x * x };
const fixed = triangle(f8, { x: [-1, 9], y: [-3, 19] }, 8, 0.5, 8), moving = triangle(f6, { x: [-0.8, 6.8], y: [-1.6, 10.5] }, 6, 0.25);
const widget1 = asWidget(fixed);
const widget3 = asWidget(moving);
export default {
  draw: {
    draw1: widget1.draw,
    draw2: widget3.draw,
  },
  read: {
    read1: widget1.read!,
    read2: widget3.read!,
  },
  format: {
    format1: widget1.params[0].show!,
    format2: widget3.params[0].show!,
  },
  position: {
    position1: asPosition(widget1.drag![0].y!),
    position2: asPosition(widget3.drag![0].y!),
  },
  curve: {
    curve1: curveOf((still(moving, 2)).draw[0]),
  },
} satisfies GuideBehaviors;
