import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { angle, box, num, pick, plus, prism, pyramid, solidWidget, degrees, type V3 } from '../solid';
const r = String.raw;
const B1 = box(8, 5, 12);
const P2 = pyramid({ A: [0, 0, 0], B: [7, 0, 0], C: [7, 6, 0], D: [0, 6, 0] }, [0, 0, 8]);
const FROM_C = ['CA', 'CB', 'CD'];
const Q = P2.pts, dir = (n: string): V3 => [Q[n][0] - Q.C[0], Q[n][1] - Q.C[1], Q[n][2] - Q.C[2]], O: V3 = [0, 0, 0];
const between = (n: string, v: V3) => { const a = angle(dir(n), O, v); return Math.min(a, 180 - a); };
const P3 = prism({ A: [0, 0, 0], B: [15, -8, 0], C: [15, 8, 0] }, 6);
const onBC = (m: number): V3 => [15, -8 + m, 0];

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = solidWidget(widgetSettings(guide, 2), B1,
    () => ({ fill: [["BCC'B'", 'a']], segs: [["AC'", 'b']], dots: 'A', at: { A: [-0.9, 0.7], B: [-0.7, -0.9] } }));
  const widget5 = solidWidget(widgetSettings(guide, 5), P2,
    ({ k }) => ({ fill: [['SAD', 'a']], segs: [['SC', 'b'], [FROM_C[k], 'c']] }),
    { read: ({ k }) => [r`הזווית עם $AD$: $${num(between(FROM_C[k][1], [0, 1, 0]))}^\circ$`, r`הזווית עם $SA$: $${num(between(FROM_C[k][1], [0, 0, 1]))}^\circ$`] });
  const widget7 = solidWidget(widgetSettings(guide, 7), (s) => plus(P3, { M: onBC(s.m) }),
    () => ({ fill: [["BCC'B'", 'a']], segs: [['AM', 'c']], dots: 'M', at: { M: [0, -1.2] } }),
    { el: 26, read: ({ m }) => [r`$\angle AMB=${num(angle(O, onBC(m), [15, -8, 0]))}^\circ$, $\quad\angle AMC=${num(angle(O, onBC(m), [15, 8, 0]))}^\circ$`] });
  return {
    draw: {
      draw1: widget2.draw,
      draw2: widget5.draw,
      draw3: widget7.draw,
    },
    format: {
      format1: degrees,
      format2: degrees,
      format3: pick(FROM_C),
      format4: degrees,
      format5: degrees,
    },
    read: {
      read1: widget5.read!,
      read2: widget7.read!,
    },
  };
}
