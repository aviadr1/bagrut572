import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { angle, at, live, n1, type XY } from '../kit.ts';
const r = String.raw, A: XY = [3, 7.4], B: XY = [0, 0], C: XY = [3 + Math.sqrt(100 - 7.4 ** 2), 0], D = at(A, B, 0.6);

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ e }) => ({ A, B, C, D, E: at(A, C, e! / 10) }), { poly: ['ABC'], seg: ['DE'], ang: ['ADE2', 'ABC2'] },
    ({ e }) => [r`$\sphericalangle ADE=${n1(angle(A, D, at(A, C, e! / 10)), 0)}^\circ,\quad\sphericalangle B=${n1(angle(A, B, C), 0)}^\circ$`]);
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
  };
}
