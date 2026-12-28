import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { live, n1, polarAt, type XY } from '../kit.ts';
const r = String.raw, A: XY = [0, 0], C: XY = [4, 3], R = 3 * Math.SQRT2;
const swing = (t: number): XY => polarAt(C, R, 180 + t);

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ t }) => ({ A, C, B: swing(t!), k: [8.3, 0] }), ({ t }) => ({ seg: ['Ak1', 'AC1', 'CB2'], ang: Math.abs(swing(t!)[1]) < 0.01 ? ['CAB3'] : ['CAk3'], poly: Math.abs(swing(t!)[1]) < 0.01 ? ['ABC'] : [] }),
    ({ t }) => [r`הגובה של $B$ מעל הקרן: $${n1(swing(t!)[1], 2)}$`]);
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
    format: {
      format1: (v) => `${v}^\\circ`,
    },
  };
}
