import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { dotMarks, mean, sd, two } from '../../../topics/g10-statistics/marks';
const r = String.raw;
const V = [1, 2, 3, 4, 5];
const line = (v: number[]): Mark[] => {
  const m = mean(v), s = sd(v);
  return [{ m: 'poly', pts: [[m - s, 0], [m + s, 0], [m + s, 3.4], [m - s, 3.4]], close: true, fill: true, color: 'c' }, ...dotMarks(v, 0, 20, 5), { m: 'seg', a: [m, 0], b: [m, 3.4], color: 'b', width: 2 }];
};

export default {
  draw: {
    draw1: ({ a, c }) => line(V.map((v) => c! * v + a!)),
  },
  read: {
    read1: ({ a, c }) => { const v = V.map((x) => c! * x + a!); return [r`נתונים: $${v.join(', ')}$`, r`$S\approx${two(sd(v))}$`]; },
  },
} satisfies GuideBehaviors;
