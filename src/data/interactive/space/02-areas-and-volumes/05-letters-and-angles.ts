import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
import { num } from '../solid';
const r = String.raw;
const sin = (t: number) => Math.sin((t * Math.PI) / 180), cos = (t: number) => Math.cos((t * Math.PI) / 180);

export default {
  draw: {
    draw1: ({ t }) => { const x = 10 * cos(t), y = 10 * sin(t); return [{ m: 'seg', a: [10, 0], b: [10, 11], color: 'fg' }, { m: 'seg', a: [-2, 0], b: [14, 0], color: 'fg' }, { m: 'seg', a: [10 - x, 0], b: [10, y], color: 'b', width: 4 }, { m: 'seg', a: [10, 0], b: [10, y], color: 'c', width: 4 }, { m: 'arc', at: [10 - x, 0], from: 0, to: t }, { m: 'text', at: [11.5, y / 2], text: num(y, 2), color: 'c' }, { m: 'text', at: [10 - x / 2 - 0.9, y / 2 + 0.6] as XY, text: '10', color: 'b' }]; },
  },
  read: {
    read1: ({ t }) => [r`$10\sin\alpha=${num(10 * sin(t), 2)}$, $10\cos\alpha=${num(10 * cos(t), 2)}$`, r`$10\tan\alpha=${num(10 * sin(t) / cos(t), 2)}$`],
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
} satisfies GuideBehaviors;
