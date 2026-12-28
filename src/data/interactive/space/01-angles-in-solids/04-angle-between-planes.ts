import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { angle, num, pick, plus, prism, pyramid, solidWidget, degrees, type V3 } from '../solid';
const r = String.raw;
const O: V3 = [0, 0, 0], S: V3 = [0, 0, 6];
const base = { A: [-8, -6, 0], B: [8, -6, 0], C: [8, 6, 0], D: [-8, 6, 0] } satisfies Record<string, V3>;
const P1 = plus(pyramid(base, S), { O });
const onBC = (t: number): V3 => [8, -6 + t, 0];
const P2 = plus(prism({ A: [0, 0, 0], B: [12, -9, 0], C: [12, 16, 0] }, 8), { K: [12, 0, 0], M: [12, 3.5, 0] });
const FEET = ['B', 'K', 'M'];
const facing = (az: number, el: number) => { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; return Math.abs(0.6 * Math.cos(e) * Math.cos(a) + 0.8 * Math.sin(e)) * 100; };

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = solidWidget(widgetSettings(guide, 2), P1,
    () => ({ fill: [['SBC', 'a']], segs: [['BC', 'b']], dots: 'O' }),
    { read: ({ az, el }) => [r`רואים $${num(facing(az, el), 0)}\%$ משטח הפאה`] });
  const widget4 = solidWidget(widgetSettings(guide, 4), (s) => plus(P1, { P: onBC(s.p) }),
    () => ({ fill: [['SOP', 'a']], segs: [['SP', 'b'], ['OP', 'a']], dots: 'P', at: { P: [0, -1.2], O: [-0.9, -0.3] } }),
    { read: ({ p }) => [r`$\angle OPC=${num(angle(O, onBC(p), P1.pts.C))}^\circ$, $\quad\angle SPO=${num(angle(S, onBC(p), O))}^\circ$`] });
  const widget6 = solidWidget(widgetSettings(guide, 6), P2,
    ({ k }) => ({ fill: [["A'BC", 'a']], segs: [[`A${FEET[k]}`, 'c'], [`A'${FEET[k]}`, 'b']], dots: 'KM', at: { K: [-0.2, -1.1], M: [0.3, -1.1] } }),
    { el: 24, read: ({ k }) => { const f = P2.pts[FEET[k]], n = FEET[k]; return [r`הזווית בין $A${n}$ ל־$BC$: $${num(angle(O, f, P2.pts.C))}^\circ$`, r`$\angle A'${n}A=${num(angle(P2.pts["A'"], f, O))}^\circ$`]; } });
  return {
    draw: {
      draw1: widget2.draw,
      draw2: widget4.draw,
      draw3: widget6.draw,
    },
    read: {
      read1: widget2.read!,
      read2: widget4.read!,
      read3: widget6.read!,
    },
    format: {
      format1: degrees,
      format2: degrees,
      format3: degrees,
      format4: pick(FEET),
      format5: degrees,
    },
    predicate: {
      predicate1: ({ az, el }) => facing(az, el) < 1,
    },
  };
}
