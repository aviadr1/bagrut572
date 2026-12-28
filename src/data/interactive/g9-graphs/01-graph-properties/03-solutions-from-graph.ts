import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { type Mark } from '../../types';
import { DRONE, wave } from '../../../topics/g9-graphs/graphs';
const r = String.raw;
const f = wave(DRONE);
const curve: Mark[] = [{ m: 'fn', f, from: -4, to: 6, color: 'a' }];

export default {
  curve: {
    curve1: curveOf(curve[0]),
  },
  draw: {
    draw1: ({ k }) => [...curve, { m: 'seg', a: [-5, k], b: [7, k], color: 'b', dash: true }],
  },
  read: {
    read1: ({ k }) => [r`קו אופקי $y=${k}$`],
  },
} satisfies GuideBehaviors;
