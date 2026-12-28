import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const strip = (s: number): Mark[] => {
  const both = Math.max(0, 60 - s);
  return [
    { m: 'poly', pts: [[0, 0], [100, 0], [100, 10], [0, 10]], close: true, color: 'muted' },
    { m: 'poly', pts: [[0, 5], [60, 5], [60, 10], [0, 10]], close: true, fill: true, color: 'a' },
    { m: 'poly', pts: [[s, 0], [s + 50, 0], [s + 50, 5], [s, 5]], close: true, fill: true, color: 'b' },
    ...(both ? [{ m: 'poly', pts: [[s, 0], [60, 0], [60, 10], [s, 10]], close: true, fill: true, color: 'c' } as Mark] : []),
    { m: 'text', at: [30, 12], text: 'A: 60', color: 'a' }, { m: 'text', at: [s + 25, -4], text: 'B: 50', color: 'b' },
  ];
};

export default {
  draw: {
    draw1: ({ s }) => strip(s),
  },
  read: {
    read1: ({ s }) => [r`בשניהם: $${60 - s}$, $\quad$ לפחות באחד: $${Math.max(60, s + 50)}$`],
  },
} satisfies GuideBehaviors;
