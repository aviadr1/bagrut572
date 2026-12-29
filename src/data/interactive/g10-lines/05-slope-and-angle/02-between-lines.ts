import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { line, seg } from '../kit';
const rad = (d: number) => (d * Math.PI) / 180;
const ray = (d: number, l = 5): [number, number] => [l * Math.cos(rad(d)), l * Math.sin(rad(d))];

export default {
  curve: {
    curve1: curveOf(line(1 / 3, 0, 'a')),
    curve2: curveOf(line(2, 0, 'c')),
  },
  draw: {
    draw1: ({ d }) => [seg(ray(200, 6), ray(20, 6), 'a'), seg(ray(d + 180, 6), ray(d, 6), 'c')],
  },
  read: {
    read1: ({ d }) => [d >= 0 ? `השני עולה ב $${d}^\\circ$` : `השני יורד ב $${-d}^\\circ$`],
  },
  predicate: {
    predicate1: ({ d }) => Math.abs(d - 20) === 60,
    predicate2: ({ d }) => d < 0 && 20 - d > 60,
  },
} satisfies GuideBehaviors;
