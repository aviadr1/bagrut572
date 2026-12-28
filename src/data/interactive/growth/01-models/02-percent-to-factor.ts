import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const num = (v: number) => String(Math.round(v * 100) / 100);

export default {
  draw: {
    draw1: ({ q }): Mark[] => [
          { m: 'bar', x: 1, y: 200, color: 'muted', label: '200' }, { m: 'bar', x: 2, y: 200 * q, color: 'a', label: num(200 * q) },
          { m: 'seg', a: [0.5, 200], b: [2.6, 200], color: 'muted', dash: true },
          { m: 'text', at: [1, -28], text: 'לפני' }, { m: 'text', at: [2, -28], text: 'אחרי' },
        ],
  },
  read: {
    read1: ({ q }) => [r`$200\cdot${q}=${num(200 * q)}$`],
  },
} satisfies GuideBehaviors;
