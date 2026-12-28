import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { dist, live, n1, type XY } from '../kit.ts';
const r = String.raw, A: XY = [2, 1], B: XY = [8, 5], gap = (x: number, y: number) => dist([x, y], A) - dist([x, y], B);

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget1 = live(widgetSettings(guide, 1), ({ x, y }) => ({ A, B, P: [x!, y!] }), { seg: ['AB1', 'AP2', 'BP3'] },
    ({ x, y }) => [r`$PA\approx${n1(dist([x!, y!], A), 2)},\quad PB\approx${n1(dist([x!, y!], B), 2)}$`]);
  return {
    draw: {
      draw1: widget1.draw,
    },
    read: {
      read1: widget1.read!,
    },
    predicate: {
      predicate1: ({ x, y }) => Math.abs(gap(x!, y!)) < 1e-9 && !(x === 5 && y === 3),
      predicate2: ({ x, y }) => gap(x!, y!) < 0,
    },
  };
}
