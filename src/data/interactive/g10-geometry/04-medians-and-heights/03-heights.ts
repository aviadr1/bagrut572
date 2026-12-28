import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { foot, live, polarAt, type Pts, type XY } from '../kit.ts';
import { heights } from '../../../topics/g10-geometry/pics-04.ts';
const r = String.raw, B: XY = [0, 0], C: XY = [8, 0];
const tri = (d: number): Pts => { const A = polarAt(B, 5, d), D = foot(A, B, C), h = d === 90 ? null : heights(A, B, C); return { A, B, C, D, ...(h ? { E: h.E!, H: h.H! } : { H: B }) }; };

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ b }) => tri(b!), ({ b }) => ({ poly: ['ABC'], seg: b === 90 ? ['AB2'] : ['AH2-', 'BH3-', 'AD2', 'BE3', 'DB5-'], ...(b === 90 ? { mute: 'DH' } : { mute: 'DE' }) }),
    ({ b }) => [b! < 90 ? r`$H$ בתוך המשולש` : b === 90 ? r`$H$ מתלכדת עם $B$` : r`$H$ מחוץ למשולש`]);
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
