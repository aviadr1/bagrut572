import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { angle, num, plus, pyramid, solidWidget, degrees, type V3 } from '../solid';
const r = String.raw;
const A: V3 = [0, 0, 0], S: V3 = [0, 0, 8];
const P1 = pyramid({ A, B: [6, -3, 0], C: [6, 8, 0] }, S);
const onBC = (t: number): V3 => [6, -3 + t, 0];

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = solidWidget(widgetSettings(guide, 2), (s) => plus(P1, { P: onBC(s.p) }),
    () => ({ fill: [['SAP', 'a']], segs: [['AP', 'a'], ['SP', 'b']], dots: 'P', at: { P: [0, -1.2] } }),
    { read: ({ p }) => [r`בבסיס: $\angle APC=${num(angle(A, onBC(p), P1.pts.C))}^\circ$`, r`בפאה: $\angle SPC=${num(angle(S, onBC(p), P1.pts.C))}^\circ$`] });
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
