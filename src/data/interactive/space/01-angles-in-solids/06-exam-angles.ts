import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { plus, pyramid, solidWidget, degrees, type V3 } from '../solid';
const base = { A: [-8, 0, 0], B: [8, 0, 0], C: [8, 6, 0], D: [-8, 6, 0] } satisfies Record<string, V3>;
const P = plus(pyramid(base, [0, 0, 15]), { H: [0, 0, 0] });

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = solidWidget(widgetSettings(guide, 2), P,
    () => ({ fill: [['SAB', 'a']], segs: [['AB', 'b']], hide: 'H' }));
  return {
    draw: {
      draw1: widget2.draw,
    },
    format: {
      format1: degrees,
      format2: degrees,
    },
  };
}
