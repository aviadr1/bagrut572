import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { dotMarks, mean, median, two } from '../../../topics/g10-statistics/marks';
const r = String.raw;
const V = [2, 3, 3, 5, 7];

export default {
  draw: {
    draw1: ({ k, c }): Mark[] => { const d = V.map((v) => v * k! + c!).filter((v) => v <= 28); return dotMarks(d.filter((v) => v <= 22), 0, 22, 2); },
  },
  read: {
    read1: ({ k, c }) => { const d = V.map((v) => v * k! + c!); return [r`נתונים: $${d.join(',\\ ')}$`, r`ממוצע $${two(mean(d))}$, חציון $${median(d)}$`]; },
  },
  predicate: {
    predicate1: ({ k, c }) => 4 * k! + c! === 11,
  },
} satisfies GuideBehaviors;
