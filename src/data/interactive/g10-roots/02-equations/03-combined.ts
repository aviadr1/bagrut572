import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;

export default {
  draw: {
    draw1: ({ k }) => {
          const d = 1 - k!; const hits = d < 0 ? [] : [...new Set([2 - 2 * Math.sqrt(d), 2 + 2 * Math.sqrt(d)])].filter((t) => t >= 0);
          return [{ m: 'fn', f: (t) => Math.sqrt(t), from: 0, color: 'a' }, { m: 'fn', f: (t) => t / 4 + k!, color: 'b' }, ...hits.map((t) => ({ m: 'dot', at: [t * t, t], color: 'c' }) as Mark)] as Mark[];
        },
  },
  read: {
    read1: ({ k }) => [r`$y=\frac14x${k === 0 ? '' : k! < 0 ? k : `+${k}`}$`, k! > 1 ? 'אין מפגש' : k! < 0 ? 'חוצה פעם אחת' : k === 1 ? 'מפגש אחד' : 'שני מפגשים'],
  },
} satisfies GuideBehaviors;
