import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { at, dist, live, n1, type XY } from '../kit.ts';
const r = String.raw, A: XY = [2, 6], B: XY = [0, 0], C: XY = [8, 0], N: XY = [5, 3], M = (f: number) => at(A, B, f / 100);

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ f }) => ({ A, B, C, N, M: M(f!) }), { poly: ['ABC'], seg: ['MN'], tick: ['AN NC'] },
    ({ f }) => [r`$MN\approx${n1(dist(M(f!), N), 2)}$`]);
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
    format: {
      format1: (v) => `${v}\\%`,
    },
  };
}
