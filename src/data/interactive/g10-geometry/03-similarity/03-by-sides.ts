import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { angle, apex, at, live, n1, type XY } from '../kit.ts';
const r = String.raw, O: XY = [0, 0], B: XY = [10, 0], C = apex(10, 8, 9), D: XY = [4, 0];
const eq = (a: number, b: number) => Math.abs(a - b) < 0.01;

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget3 = live(widgetSettings(guide, 3), ({ e }) => ({ A: O, B, C, D, E: at(O, C, e! / 8) }), { poly: ['ABC'], seg: ['DE'] },
    ({ e }) => [r`$\frac{AD}{AC}=0.5,\quad\frac{AE}{AB}=${n1(e! / 10, 2)}$`, r`$\sphericalangle ADE=${n1(angle(O, D, at(O, C, e! / 8)), 0)}^\circ,\quad\sphericalangle C=${n1(angle(O, C, B), 0)}^\circ$`]);
  return {
    draw: {
      draw1: widget3.draw,
    },
    read: {
      read1: widget3.read!,
    },
    predicate: {
      predicate1: ({ e }) => eq(e!, 5),
      predicate2: ({ e }) => eq(e!, 3.2),
    },
  };
}
