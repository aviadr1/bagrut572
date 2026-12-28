import { type GuideBehaviors } from '../../decode.ts';
import { polar, type Mark, type XY } from '../../types';
import { r } from '../scene';
const sum = (t: number): Mark[] => {
  const u: XY = [5, 0], v = polar(3, t), e: XY = [u[0] + v[0], v[1]];
  return [
    { m: 'poly', pts: [[0, 0], u, e, v], close: true, color: 'muted' }, { m: 'arrow', a: [0, 0], b: u, color: 'a', width: 3 }, { m: 'arrow', a: [0, 0], b: e, color: 'e', width: 3.5 },
    { m: 'arrow', a: [0, 0], b: v, color: 'b', width: 3 }, { m: 'text', at: [2.6, -0.65], text: '\\u{u}', color: 'a' },
    { m: 'arc', at: [0, 0], from: 0, to: t, color: 'c' },
  ];
};

export default {
  draw: {
    draw1: ({ t }) => sum(t),
  },
  read: {
    read1: ({ t }) => [r`$|~u+~v|\approx${Math.round(100 * Math.sqrt(34 + 30 * Math.cos((t * Math.PI) / 180))) / 100}$`],
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
} satisfies GuideBehaviors;
