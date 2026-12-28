import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { circum, live, polarAt, type Pts, type XY } from '../kit.ts';
const r = String.raw, C: XY = [0, 0], B: XY = [6, 0];
const turn = (d: number): Pts => { const A = polarAt(C, 5, d); return { A, B, C, O: circum(A, B, C) }; };

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget3 = live(widgetSettings(guide, 3), ({ c }) => turn(c!), { poly: ['ABC'], seg: ['OA2-', 'OB2-', 'OC2-'] },
    ({ c }) => [c! < 90 ? r`$O$ בתוך המשולש` : c === 90 ? r`$O$ על $AB$` : r`$O$ מחוץ למשולש`]);
  return {
    draw: {
      draw1: widget3.draw,
    },
    read: {
      read1: widget3.read!,
    },
    format: {
      format1: (v) => `${v}^\\circ`,
    },
  };
}
