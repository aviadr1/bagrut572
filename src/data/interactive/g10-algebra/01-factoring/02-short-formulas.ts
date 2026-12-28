import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const box = (x: number, y: number, w: number, h: number, color: 'a' | 'b' | 'c' | 'muted', text: string, fill = true): Mark[] => [
  { m: 'poly', pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], close: true, fill, dash: !fill, color },
  ...(text ? [{ m: 'text', at: [x + w / 2, y + h / 2], text, anchor: 'middle', dy: 5, color } as Mark] : []),
];

export default {
  draw: {
    draw1: ({ n }) => [...box(0, 0, 7, 7, 'a', 'a^2'), ...box(7, 7, 3, 3, 'c', 'b^2'), ...box(7, 0, 3, 7, n > 0 ? 'b' : 'muted', n > 0 ? 'ab' : '', n > 0), ...box(0, 7, 7, 3, n > 1 ? 'b' : 'muted', n > 1 ? 'ab' : '', n > 1), ...(n > 2 ? box(11, 0, 3, 7, 'b', 'ab') : []),
          { m: 'text', at: [3.5, -1.2], text: 'a', anchor: 'middle' }, { m: 'text', at: [8.5, -1.2], text: 'b', anchor: 'middle' }, { m: 'text', at: [-0.9, 3.5], text: 'a', anchor: 'middle' }, { m: 'text', at: [-0.9, 8.5], text: 'b', anchor: 'middle' }],
  },
  read: {
    read1: ({ n }) => [r`השטח הצבוע: $a^2+b^2${n ? `+${n === 1 ? '' : n}ab` : ''}$`],
  },
} satisfies GuideBehaviors;
