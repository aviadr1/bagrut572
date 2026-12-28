import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { apex, live, n1, type Pts, type XY } from '../kit.ts';
import { LOW } from '../../../topics/g10-geometry/pics-03.ts';
const r = String.raw, O: XY = [0, 0], S: Pts = { A: O, B: [4, 0], C: apex(4, 2, 3) };
const big = (a: number, b: number): Pts => { const F = apex(10, a, b); return { ...S, D: [5.5, 0], E: [15.5, 0], F: [5.5 + F[0], F[1]] }; };

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = live(widgetSettings(guide, 2), ({ a, b }) => big(a!, b!), { poly: ['ABC', 'DEF3'], name: LOW },
    ({ a, b }) => [r`$\frac{DE}{AB}=2.5,\quad\frac{DF}{AC}=${n1(a! / 2, 2)},\quad\frac{EF}{BC}=${n1(b! / 3, 2)}$`]);
  return {
    draw: {
      draw1: widget2.draw,
    },
    read: {
      read1: widget2.read!,
    },
  };
}
