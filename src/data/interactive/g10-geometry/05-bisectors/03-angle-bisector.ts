import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { dist, foot, live, n1, type XY } from '../kit.ts';
const r = String.raw, A: XY = [0, 12], B: XY = [16, 0], C: XY = [0, 0], far = (d: number) => dist([d, 0], foot([d, 0], A, B));

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget2 = live(widgetSettings(guide, 2), ({ d }) => ({ A, B, C, D: [d!, 0], E: foot([d!, 0], A, B) }), { poly: ['ABC'], seg: ['AD4-', 'DE2', 'CD3'], right: ['ACB', 'DEB'] },
    ({ d }) => [r`$DE=${n1(far(d!), 2)},\quad DC=${n1(d!)}$`]);
  return {
    draw: {
      draw1: widget2.draw,
    },
    read: {
      read1: widget2.read!,
    },
  };
}
