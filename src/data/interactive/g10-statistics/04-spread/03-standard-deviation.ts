import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { dotMarks, sd, two } from '../../../topics/g10-statistics/marks';
const r = String.raw;

export default {
  draw: {
    draw1: ({ a, b }) => { const v = [6 - b!, 6 - a!, 6, 6 + a!, 6 + b!], s = sd(v); return [{ m: 'poly', pts: [[6 - s, 0], [6 + s, 0], [6 + s, 3.7], [6 - s, 3.7]], close: true, fill: true, color: 'c' } as Mark, ...dotMarks(v, 0, 12, 2)]; },
  },
  read: {
    read1: ({ a, b }) => [r`ריבועים: $${b! ** 2}+${a! ** 2}+0+${a! ** 2}+${b! ** 2}=${2 * (a! ** 2 + b! ** 2)}$`, r`$S\approx${two(Math.sqrt((2 * (a! ** 2 + b! ** 2)) / 5))}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => a! ** 2 + b! ** 2 === 10,
    predicate2: ({ a, b }) => a! ** 2 + b! ** 2 > 10,
    predicate3: ({ a, b }) => a! ** 2 + b! ** 2 < 10,
  },
} satisfies GuideBehaviors;
