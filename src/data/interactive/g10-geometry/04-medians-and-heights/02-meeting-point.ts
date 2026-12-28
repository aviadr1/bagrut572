import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { dist, live, n1, type XY } from '../kit.ts';
import { medians } from '../../../topics/g10-geometry/pics-04.ts';
const r = String.raw, B: XY = [0, 0], C: XY = [10, 0];
const at = (a: number, h: number) => medians([a, h], B, C);

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ a, h }) => at(a!, h!), { poly: ['ABC'], seg: ['AD', 'BE3', 'CF4'] },
    ({ a, h }) => { const p = at(a!, h!); return [r`$AG=${n1(dist(p.A!, p.G!), 2)},\quad GD=${n1(dist(p.G!, p.D!), 2)}$`]; });
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
    predicate: {
      predicate1: ({ a, h }) => Math.hypot(a! - 5, h!) > 6,
    },
  };
}
