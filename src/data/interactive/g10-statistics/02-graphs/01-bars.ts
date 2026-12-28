import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { barMarks } from '../../../topics/g10-statistics/marks';
const r = String.raw;
const V = [31, 35];

export default {
  draw: {
    draw1: ({ s }): Mark[] => { const h = (v: number) => (v - s!) / (35 - s!); return [...barMarks(V.map(h), ['יוני', 'יולי'], (i) => (i ? 'b' : 'a'), 0, 0, false), { m: 'text', at: [0.3, 0], text: String(s), dy: 5, size: 15, color: 'muted', anchor: 'middle' }]; },
  },
  read: {
    read1: ({ s }) => [r`גבהים בציור: $${31 - s!}$ ו־$${35 - s!}$`],
  },
} satisfies GuideBehaviors;
