import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, dot } from '../kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ t }) => { const p = polar(1, t); return [{ m: 'ring', at: [0, 0], r: 1, dash: true }, { m: 'poly', pts: [[0, 0], [1, 0], [1 + p[0], p[1]], p], close: true, fill: true, color: 'a' }, { m: 'arrow', a: [0, 0], b: [1 + p[0], p[1]], color: 'c' }, dot([1, 0], 'a')]; },
  },
  read: {
    read1: ({ t }) => [r`$|1+\text{cis}\,\alpha|=${Math.round(200 * Math.cos((t * Math.PI) / 360)) / 100}$`, r`$\arg(1+\text{cis}\,\alpha)=${t / 2}^\circ$`],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
