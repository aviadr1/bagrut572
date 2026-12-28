import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const mix = (w: number, a: number, b: number): Mark[] => {
  const t = (w * a + (100 - w) * b) / 100;
  return [
    { m: 'poly', pts: [[0, 0], [w, 0], [w, a], [0, a]], close: true, fill: true, color: 'a' }, { m: 'poly', pts: [[w, 0], [100, 0], [100, b], [w, b]], close: true, fill: true, color: 'b' },
    { m: 'seg', a: [0, t], b: [100, t], color: 'c', dash: true, width: 3 },
    { m: 'text', at: [w / 2, -8], text: 'מכונה 1', color: 'a' }, { m: 'text', at: [(w + 100) / 2, -8], text: 'מכונה 2', color: 'b' },
  ];
};

export default {
  draw: {
    draw1: ({ w }) => mix(w, 4, 12).map((m) => (m.m === 'text' ? { ...m, at: [m.at[0], -1.4], dy: 4 } : m)),
  },
  read: {
    read1: ({ w }) => [r`בסך הכול: $${(w * 4 + (100 - w) * 12) / 100}\%$`],
  },
} satisfies GuideBehaviors;
