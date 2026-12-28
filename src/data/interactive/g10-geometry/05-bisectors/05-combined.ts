import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { bis, live, type Pts, type XY } from '../kit.ts';
const r = String.raw, B: XY = [0, 0], C: XY = [10, 0];
const top = (a: number): Pts => { const A: XY = [a, 6]; return { A, B, C, H: [a, 0], D: bis(A, B, C), M: [5, 0] }; };

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ a }) => top(a!), ({ a }) => ({ poly: ['ABC'], seg: a === 5 ? ['AM2'] : ['AH3', 'AD2', 'AM5'], ...(a === 5 ? { mute: 'HD' } : { name: { H: 270, D: 270, M: 270 } }) }),
    ({ a }) => [a === 5 ? r`$AB=AC$` : a! < 5 ? r`$AB\lt AC$` : r`$AB\gt AC$`]);
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
    predicate: {
      predicate1: ({ a }) => Math.abs(a! - 5) === 1,
    },
  };
}
