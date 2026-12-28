import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { deg, dist, live, n1, polarAt, type XY } from '../kit.ts';
const r = String.raw, A: XY = [-5, 0], B: XY = [5, 0], O: XY = [0, 0];
const C = (t: number) => polarAt(O, 5, t);

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ t }) => ({ A, B, M: O, C: C(t!) }), { poly: ['ABC'], seg: ['CM'], right: ['ACB'] },
    ({ t }) => [r`$AC\approx${n1(dist(A, C(t!)), 2)},\quad BC\approx${n1(dist(B, C(t!)), 2)}$`, r`$CM=${n1(dist(O, C(t!)), 2)}$`]);
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
    format: {
      format1: deg,
    },
  };
}
