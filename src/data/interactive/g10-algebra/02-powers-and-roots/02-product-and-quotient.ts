import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;

export default {
  draw: {
    draw1: ({ b }) => { const q = (x: number, y: number, w: number, h: number, color: 'a' | 'b' | 'c', text: string): Mark[] => (w && h ? [{ m: 'poly', pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], close: true, fill: true, color }, { m: 'text', at: [x + w / 2, y + h / 2], text, anchor: 'middle', dy: 5 }] : []); return [...q(0, 0, 6, 6, 'a', '36'), ...q(6, 6, b, b, 'b', String(b * b)), ...q(6, 0, b, 6, 'c', String(6 * b)), ...q(0, 6, 6, b, 'c', String(6 * b))]; },
  },
  read: {
    read1: ({ b }) => [r`סכום השטחים: $36+${b * b}=${36 + b * b}$`, r`הריבוע הגדול: $(6+${b})^2=${(6 + b) ** 2}$`],
  },
} satisfies GuideBehaviors;
