import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { angle, box, mid, num, pick, plus, pyramid, solidWidget, degrees, type V3 } from '../solid';
const r = String.raw;
const B1 = box(12, 16, 15);
const walk = (t: number): V3 => (t <= 16 ? [12, t, 0] : [28 - t, 16, 0]);
const rect = { A: [-4.5, -6, 0], B: [4.5, -6, 0], C: [4.5, 6, 0], D: [-4.5, 6, 0] } satisfies Record<string, V3>;
const P2 = plus(pyramid(rect, [0, 0, 10]), { O: [0, 0, 0], M: mid(rect.B, rect.C) });
const TRI = ['SBC', 'SMO', 'SOC'];

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = solidWidget(widgetSettings(guide, 2), (s) => plus(B1, { P: walk(s.t) }),
    () => ({ fill: [["AC'P", 'a']], segs: [["AC'", 'b'], ['AP', 'a']], angles: [["C'AP", undefined, 'b']], dots: 'P', at: { P: [-1.2, -0.5] } }),
    { el: 22, read: ({ t }) => [r`$\angle C'AP=${num(angle(B1.pts["C'"], [0, 0, 0], walk(t)))}^\circ$`] });
  const widget5 = solidWidget(widgetSettings(guide, 5), P2,
    ({ k }) => ({ fill: [[TRI[k], 'a']], segs: [['SC', 'b']], dots: 'OM' }),
    { read: ({ k }) => [[r`צלעות המשולש: $SB$, $BC$, $SC$`, r`צלעות המשולש: $SM$, $MO$, $SO$`, r`צלעות המשולש: $SO$, $OC$, $SC$`][k]] });
  return {
    draw: {
      draw1: widget2.draw,
      draw2: widget5.draw,
    },
    read: {
      read1: widget2.read!,
      read2: widget5.read!,
    },
    format: {
      format1: degrees,
      format2: pick(TRI, (n) => r`\triangle ${n}`),
      format3: degrees,
    },
  };
}
