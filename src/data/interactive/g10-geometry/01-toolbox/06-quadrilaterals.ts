import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { deg, live, polarAt, type Pts, type XY } from '../kit.ts';
const r = String.raw, O: XY = [0, 0];
const X = (p: number, q: number, t: number, p2 = p, q2 = q): Pts => ({ A: polarAt(O, p, 90 + t / 2), C: polarAt(O, p2, 270 + t / 2), D: polarAt(O, q, 90 - t / 2 + 180), B: polarAt(O, q2, 90 - t / 2), O });
const s = { poly: ['ABCD'], seg: ['AC2', 'BD3'] };

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ p, q, t }) => X(p!, q!, t!), s,
    ({ p, q }) => [r`$AC=${2 * p!},\quad BD=${2 * q!}$`]);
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
    predicate: {
      predicate1: ({ p, q, t }) => p === q && t !== 90,
      predicate2: ({ p, q }) => p === q,
    },
  };
}
