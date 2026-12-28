import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const cube: Mark = { m: 'fn', f: (x) => x ** 3, color: 'a' };

export default {
  curve: {
    curve1: curveOf(cube),
  },
  draw: {
    draw1: ({ t }): Mark[] => [cube, { m: 'seg', a: [-2.4, -3.375], b: [2.4, -3.375], color: 'c', dash: true }, { m: 'seg', a: [t, 0], b: [t, t ** 3], color: 'b' }],
  },
  read: {
    read1: ({ t }) => [r`$(${t})^3=${t ** 3}$`],
  },
  position: {
    position1: ({ t }) => t ** 3,
  },
} satisfies GuideBehaviors;
