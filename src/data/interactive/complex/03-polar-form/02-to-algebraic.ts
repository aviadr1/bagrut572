import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { deg, line } from '../kit';
export default {
  draw: {
    draw1: ({ t }) => { const p = polar(1, t); return [{ m: 'ring', at: [0, 0], r: 1, dash: true }, { m: 'arrow', a: [0, 0], b: p, color: 'b' }, line([p[0], 0], p, 'c'), { m: 'seg', a: [0, 0], b: [p[0], 0], color: 'a', width: 4 }]; },
  },
  read: {
    read1: ({ t }) => { const p = polar(1, t).map((v) => Math.round(v * 1000) / 1000 || 0); return [`$\\cos\\theta=${p[0]}$, $\\quad \\sin\\theta=${p[1]}$`]; },
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
