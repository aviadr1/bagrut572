import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { angle, live, n1 } from '../kit.ts';
import { onBC } from '../../../topics/g10-geometry/pics-05.ts';
const r = String.raw, t = onBC(10, 6, 9);
const parts = (d: number) => [angle(t.B!, t.A!, [d, 0]), angle([d, 0], t.A!, t.C!)] as const;

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = live(widgetSettings(guide, 2), ({ d }) => ({ ...t, D: [d!, 0] }), { poly: ['ABD2', 'ADC3'], len: ['AB=6', 'AC=9'] },
    ({ d }) => { const [a, b] = parts(d!); return [r`$\sphericalangle BAD\approx${n1(a)}^\circ,\quad\sphericalangle DAC\approx${n1(b)}^\circ$`, r`$BD=${n1(d!)},\quad DC=${n1(10 - d!)}$`]; });
  return {
    draw: {
      draw1: widget2.draw,
    },
    read: {
      read1: widget2.read!,
    },
  };
}
