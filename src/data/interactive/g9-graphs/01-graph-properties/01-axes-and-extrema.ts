import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { DRONE, wave } from '../../../topics/g9-graphs/graphs';
const r = String.raw;
const f = wave(DRONE);
const curve: Mark[] = [{ m: 'fn', f, from: -4, to: 6, color: 'a' }];

export default {
  curve: {
    curve1: f,
    curve2: f,
  },
  draw: {
    draw1: ({ t }) => [...curve, { m: 'seg', a: [t, 0], b: [t, f(t)], color: 'b', dash: true }],
  },
  read: {
    read1: ({ t }) => [r`$x=${t}$, $y\approx ${Math.round(f(t) * 100) / 100}$`],
  },
  position: {
    position1: ({ t }) => f(t),
  },
  predicate: {
    predicate1: ({ t }) => Math.abs(t + 1) <= 1,
  },
} satisfies GuideBehaviors;
