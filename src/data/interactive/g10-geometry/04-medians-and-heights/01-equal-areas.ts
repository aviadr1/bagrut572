import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { area, live, n1, type XY } from '../kit.ts';
const r = String.raw, A: XY = [2, 6], B: XY = [0, 0], C: XY = [12, 0];

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = live(widgetSettings(guide, 2), ({ d }) => ({ A, B, C, D: [d!, 0] }), { poly: ['ABD2', 'ADC3'] },
    ({ d }) => [r`$BC=12,\quad S_{\triangle ABD}=${n1(area(A, B, [d!, 0]))},\quad S_{\triangle ABC}=36$`]);
  return {
    draw: {
      draw1: widget2.draw,
    },
    read: {
      read1: widget2.read!,
    },
  };
}
