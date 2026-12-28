import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { mid, pick, plus, pyramid, solidWidget, degrees, type V3 } from '../solid';
const r = String.raw;
const right = (a: number, b: number, h: number) => {
  const base = { A: [-a / 2, -b / 2, 0], B: [a / 2, -b / 2, 0], C: [a / 2, b / 2, 0], D: [-a / 2, b / 2, 0] } satisfies Record<string, V3>;
  return plus(pyramid(base, [0, 0, h]), { O: [0, 0, 0], M: mid(base.B, base.C) });
};
const P1 = right(12, 12, 7);
const TRI = ['SOM', 'SOC', 'SMC'], AT = { O: [-0.9, -0.2], M: [0.1, -1.1] } as Record<string, [number, number]>;

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = solidWidget(widgetSettings(guide, 2), P1,
    ({ k }) => ({ fill: [[TRI[k], 'a']], right: [['SOM', 'SOC', 'SMC'][k]], dots: 'OM', at: AT }),
    { read: ({ k }) => [[r`צלעות: $SO$, $OM$, $SM$`, r`צלעות: $SO$, $OC$, $SC$`, r`צלעות: $SM$, $MC$, $SC$`][k]] });
  return {
    draw: {
      draw1: widget2.draw,
    },
    read: {
      read1: widget2.read!,
    },
    format: {
      format1: pick(TRI, (n) => r`\triangle ${n}`),
      format2: degrees,
    },
  };
}
