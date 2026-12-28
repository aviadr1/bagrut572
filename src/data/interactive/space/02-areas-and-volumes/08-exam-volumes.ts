import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { angle, num, pick, plus, prism, solidWidget, degrees, type V3 } from '../solid';
const r = String.raw;
const A: V3 = [0, 0, 0], P = plus(prism({ A, B: [15, -8, 0], C: [15, 8, 0] }, 5 * Math.sqrt(3)), { M: [15, 0, 0] });
const ANG = ["A'BA", "A'MA", "AA'M"], AT = { M: [0.1, -1.1] } as Record<string, [number, number]>;
const parts = (s: string) => (s.match(/[A-Z]'?/g) ?? []).map((n) => P.pts[n]) as [V3, V3, V3];

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = solidWidget(widgetSettings(guide, 2), P,
    ({ k }) => ({ fill: [["A'BC", 'a']], segs: k ? [["A'M", 'b'], ['AM', 'c']] : [["A'B", 'b'], ['AB', 'c']], angles: [[ANG[k]]], dots: 'M', at: AT }),
    { el: 24, read: ({ k }) => [r`$\angle ${ANG[k]}=${num(angle(...parts(ANG[k])))}^\circ$`] });
  return {
    draw: {
      draw1: widget2.draw,
    },
    read: {
      read1: widget2.read!,
    },
    format: {
      format1: pick(ANG, (n) => r`\angle ${n}`),
      format2: degrees,
    },
  };
}
