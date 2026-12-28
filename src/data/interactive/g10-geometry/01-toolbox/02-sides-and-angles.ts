import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { deg, dist, live, n1, polarAt, type XY } from '../kit.ts';
const r = String.raw, A: XY = [0, 0];

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ t }) => ({ A, B: [7, 0], C: polarAt(A, 4, t!) }), ({ t }) => ({ poly: ['ABC'], len: ['AB=7', 'AC=4'], ang: [`BAC=${t}°`] }),
    ({ t }) => [r`$BC\approx${n1(dist([7, 0], polarAt(A, 4, t!)), 2)}$`]);
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
    format: {
      format1: deg,
    },
  };
}
