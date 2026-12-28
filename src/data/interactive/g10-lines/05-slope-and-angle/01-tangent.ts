import { type GuideBehaviors } from '../../decode.ts';
import { line, seg } from '../kit';
const deg = (m: number) => Math.round((Math.atan(Math.abs(m)) * 180) / Math.PI);

export default {
  draw: {
    draw1: ({ m }) => [line(m, 0, 'c'), ...(m === 0 ? [] : [seg([0, 0], [1, 0], 'd'), seg([1, 0], [1, m], 'e')])],
  },
  read: {
    read1: ({ m }) => [`$\\tan\\alpha=${Math.abs(m)}$, $\\;\\alpha\\approx${deg(m)}^\\circ$`],
  },
} satisfies GuideBehaviors;
