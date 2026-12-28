import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { dist, live, n1, type XY } from '../kit.ts';
const r = String.raw, B: XY = [-4, 0], C: XY = [4, 0], M: XY = [0, 0];

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ a }) => ({ A: [a!, 5.5], B, C, M, H: [a!, 0] }), ({ a }) => ({ poly: ['ABC'], seg: a === 0 ? ['AM2'] : ['AM2', 'AH3-'], right: a === 4 ? [] : ['AHC'], tick: ['BM MC'], mute: a === 0 ? 'H' : '' }),
    ({ a }) => [r`$AB\approx${n1(dist([a!, 5.5], B), 2)},\quad AC\approx${n1(dist([a!, 5.5], C), 2)}$`]);
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
    predicate: {
      predicate1: ({ a }) => Math.abs(a!) <= 1,
    },
  };
}
