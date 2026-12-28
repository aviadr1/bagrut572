import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { live, mid, n1, type Pts, type XY } from '../kit.ts';
const r = String.raw, O: XY = [0, 0];
const trap = (a: number, b: number, h = 4.6, x = (b - a) * 0.35): Pts => { const A: XY = [x, h], B: XY = [x + a, h], C: XY = [b, 0]; return { A, B, C, D: O, M: mid(A, O), N: mid(B, C), P: mid(A, C) }; };

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget3 = live(widgetSettings(guide, 3), ({ a, b }) => trap(a!, b!), { poly: ['ABCD'], seg: ['MP2', 'PN3', 'AC5-'] },
    ({ a, b }) => [r`$MP=${n1(b! / 2)},\quad PN=${n1(a! / 2)}$`]);
  return {
    draw: {
      draw1: widget3.draw,
    },
    read: {
      read1: widget3.read!,
    },
  };
}
