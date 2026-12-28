import { type GuideBehaviors } from '../../decode.ts';
import { polar, type Mark } from '../../types';
import { cos, sin } from '../../../topics/g10-trig/draw';
const r = String.raw;
const ladder = (t: number): Mark[] => {
  const [x, y] = polar(1, t);
  return [
    { m: 'seg', a: [-0.1, 0], b: [1.12, 0], color: 'muted' },
    { m: 'poly', pts: [[0, 0], [x, 0], [x, y]], close: true, fill: true, color: 'a' },
    { m: 'seg', a: [0, 0], b: [x, 0], color: 'c', width: 4 }, { m: 'seg', a: [x, 0], b: [x, y], color: 'b', width: 4 },
    { m: 'arc', at: [0, 0], from: 0, to: t, color: 'd' },
  ];
};

export default {
  draw: {
    draw1: ({ t }) => ladder(t!),
  },
  read: {
    read1: ({ t }) => [r`$\sin${t}^\circ\approx${sin(t!).toFixed(2)}$, $\ \cos${t}^\circ\approx${cos(t!).toFixed(2)}$`],
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
  predicate: {
    predicate1: ({ t }) => (t ?? 0) < 45,
    predicate2: ({ t }) => (t ?? 0) > 45,
  },
} satisfies GuideBehaviors;
