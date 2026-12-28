import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { angle, mid, num, plus, pyramid, solidWidget, degrees, type V3 } from '../solid';
const r = String.raw;
const base = { A: [-7, -7, 0], B: [7, -7, 0], C: [7, 7, 0], D: [-7, 7, 0] } satisfies Record<string, V3>, O: V3 = [0, 0, 0], M = mid(base.B, base.C);
const at = (h: number) => plus(pyramid(base, [0, 0, h]), { O, M });
const AT = { O: [-0.9, -0.2], M: [0.1, -1.1] } as Record<string, [number, number]>;

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = solidWidget(widgetSettings(guide, 2), (s) => at(s.h),
    () => ({ segs: [['SM', 'a'], ['OM', 'a'], ['SC', 'b'], ['OC', 'b'], ['SO', 'c']], dots: 'OM', at: AT }),
    { read: ({ h }) => [r`הפאה: $\angle SMO=${num(angle([0, 0, h], M, O))}^\circ$`, r`המקצוע: $\angle SCO=${num(angle([0, 0, h], base.C, O))}^\circ$`] });
  return {
    draw: {
      draw1: widget2.draw,
    },
    read: {
      read1: widget2.read!,
    },
    format: {
      format1: degrees,
    },
  };
}
