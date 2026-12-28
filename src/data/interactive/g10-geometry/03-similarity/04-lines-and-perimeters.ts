import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { n1, live, at, type Pts, type XY } from '../kit.ts';
const r = String.raw, O: XY = [0, 0], A: XY = [5, 7], C: XY = [14, 0];
const box = (h: number): Pts => { const P = at(O, A, h / 7), Q = at(C, A, h / 7); return { A, B: O, C, P, Q, S: [Q[0], 0], R: [P[0], 0] }; };

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget4 = live(widgetSettings(guide, 4), ({ h }) => box(h!), { poly: ['ABC', 'PQSR2'], name: { R: 270, S: 270 } },
    ({ h }) => [r`$PR=${h},\quad PQ=${n1(14 * (1 - h! / 7))}$`]);
  return {
    draw: {
      draw1: widget4.draw,
    },
    read: {
      read1: widget4.read!,
    },
  };
}
