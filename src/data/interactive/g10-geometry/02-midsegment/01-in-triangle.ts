import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { dist, live, mid, n1, type XY } from '../kit.ts';
const r = String.raw, B: XY = [0, 0];

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ a, c }) => { const A: XY = [a!, 5.5], C: XY = [c!, 0]; return { A, B, C, M: mid(A, B), N: mid(A, C) }; }, { poly: ['ABC'], seg: ['MN'] },
    ({ a, c }) => [r`$MN=${n1(dist(mid([a!, 5.5], B), mid([a!, 5.5], [c!, 0])), 2)}$`]);
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
  };
}
