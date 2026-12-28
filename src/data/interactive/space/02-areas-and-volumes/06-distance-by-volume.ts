import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { angle, dist, mid, num, pick, plus, pyramid, solidWidget, degrees, type V3 } from '../solid';
const r = String.raw;
const n = [1 / 2, 1 / 4, 1 / 6], nn = n[0] ** 2 + n[1] ** 2 + n[2] ** 2;
const T = plus(pyramid({ A: [0, 0, 0], B: [2, 0, 0], C: [0, 4, 0] }, [0, 0, 6]), { F: [n[0] / nn, n[1] / nn, n[2] / nn] });
const FACES = [['ABC', 'SA', '4', '6'], ['SAB', 'CA', '6', '4'], ['SAC', 'BA', '12', '2'], ['SBC', 'AF', '14', '1.71']];
const A: V3 = [0, 0, 0], B: V3 = [9, 0, 0], S: V3 = [0, 0, 12];
const P = pyramid({ A, B, C: [9, 10, 0] }, S);

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = solidWidget(widgetSettings(guide, 2), T,
    ({ k }) => ({ fill: [[FACES[k][0], 'a']], segs: [[FACES[k][1], 'b']], hide: k === 3 ? '' : 'F', dots: k === 3 ? 'F' : '', at: { A: [-0.9, 0.5], F: [0.9, 0.3] } }),
    { read: ({ k }) => [r`שטח הבסיס: $${FACES[k][2]}$`, r`הגובה אליו: $${FACES[k][3]}$, $\quad V=8$`] });
  const widget7 = solidWidget(widgetSettings(guide, 7), (s) => plus(P, { F: mid(B, S, s.f / 15) }),
    () => ({ fill: [['SBC', 'a']], segs: [['AF', 'b']], dots: 'F', at: { F: [0.9, 0.4] } }),
    { read: ({ f }) => [r`$AF=${num(dist(A, mid(B, S, f / 15)), 2)},\quad\angle AFB=${f === 0 ? '-' : `${num(angle(A, mid(B, S, f / 15), B))}^\\circ`}$`] });
  return {
    draw: {
      draw1: widget2.draw,
      draw2: widget7.draw,
    },
    read: {
      read1: widget2.read!,
      read2: widget7.read!,
    },
    format: {
      format1: pick(FACES.map((f) => f[0])),
      format2: degrees,
      format3: (v) => String(v),
      format4: degrees,
    },
    predicate: {
      predicate2: ({ f }) => Math.abs(f - 5.4) < 0.01,
    },
  };
}
