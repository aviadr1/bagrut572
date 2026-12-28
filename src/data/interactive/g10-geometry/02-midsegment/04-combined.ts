import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { dist, live, mid, n1, polarAt, type Pts, type XY } from '../kit.ts';
const r = String.raw, O: XY = [0, 0];
const mids = (p: Pts): Pts => ({ ...p, K: mid(p.A!, p.B!), L: mid(p.B!, p.C!), M: mid(p.C!, p.D!), N: mid(p.D!, p.A!) });
const X = (p: number, s: number, t: number): Pts => mids({ A: [-0.35 * p, 0], C: [0.65 * p, 0], B: polarAt(O, 0.45 * s, t), D: polarAt(O, -0.55 * s, t) });

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget3 = live(widgetSettings(guide, 3), ({ p, s, t }) => X(p!, s!, t!), { poly: ['ABCD', 'KLMN2'], seg: ['AC3-', 'BD5-'] },
    ({ p, s, t }) => { const z = X(p!, s!, t!); return [r`$KL=${n1(dist(z.K!, z.L!))},\quad LM=${n1(dist(z.L!, z.M!))}$`]; });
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
    predicate: {
      predicate1: ({ p, s, t }) => p === s && t !== 90,
      predicate2: ({ p, s }) => p === s,
    },
  };
}
