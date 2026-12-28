import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { mid, num, plus, pyramid, solidWidget, degrees, type V3 } from '../solid';
const r = String.raw;
const base = { A: [-5, -5, 0], B: [5, -5, 0], C: [5, 5, 0], D: [-5, 5, 0] } satisfies Record<string, V3>, S: V3 = [0, 0, 10];
const cut = (k: number) => plus(pyramid(base, S), { P: mid(S, base.A, k), Q: mid(S, base.B, k), R: mid(S, base.C, k), T: mid(S, base.D, k) });
const SMALL = { fill: [['PQRT', 'b'], ['SQR', 'b']] as [string, 'b'][], segs: [['PQ', 'b'], ['QR', 'b'], ['RT', 'b'], ['TP', 'b']] as [string, 'b'][], hide: 'QRT', at: { P: [-0.9, 0.5] } as Record<string, [number, number]> };

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = solidWidget(widgetSettings(guide, 2), (s) => cut(s.k),
    () => SMALL,
    { read: ({ k }) => [r`אורכים: $${num(100 * k, 0)}\%$`, r`שטח החתך: $${num(100 * k * k)}\%$`, r`נפח עליון: $${num(100 * k ** 3)}\%$`] });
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
