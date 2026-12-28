import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const beam = (p: number, shown = true): Mark[] => {
  const x = 70 + 20 * p;
  return [
    { m: 'seg', a: [63, 0], b: [97, 0], color: 'muted', width: 2 },
    ...(p < 1 ? [{ m: 'dot', at: [70, 0.9], r: 6 + 16 * Math.sqrt(1 - p), color: 'a' } as Mark] : []), ...(p > 0 ? [{ m: 'dot', at: [90, 0.9], r: 6 + 16 * Math.sqrt(p), color: 'c' } as Mark] : []),
    ...[70, 80, 90].map((t): Mark => ({ m: 'text', at: [t, 0], text: String(t), dy: 20, size: 15, color: 'muted' })),
    ...(shown ? [{ m: 'poly', pts: [[x, 0], [x - 1.1, -0.35], [x + 1.1, -0.35]], close: true, fill: true, color: 'b' } as Mark] : []),
  ];
};

export default {
  draw: {
    draw1: ({ p }) => beam(p! / 100),
  },
  read: {
    read1: ({ p }) => [r`משקל העבודה: $${100 - p!}\%$`],
  },
  format: {
    format1: (v) => r`${v}\%`,
  },
} satisfies GuideBehaviors;
