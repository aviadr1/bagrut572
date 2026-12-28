import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { live, type XY } from '../kit.ts';
const r = String.raw, O: XY = [0, 0];

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ b, h }) => ({ A: O, B: [3, 0], C: [1, 2.1], E: [3 * b!, 0], F: [b!, 2.1 * h!] }), { poly: ['AEF', 'ABC2'], mute: 'BC' },
    ({ b, h }) => [r`השטח גדול פי $${b! * h!}$`]);
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
    predicate: {
      predicate1: ({ b, h }) => b! * h! === 4,
      predicate2: ({ b, h }) => b === h,
    },
  };
}
