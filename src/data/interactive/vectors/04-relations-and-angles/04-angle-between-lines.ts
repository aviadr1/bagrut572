import { type GuideBehaviors } from '../../decode.ts';
import { polar, type Mark, type XY } from '../../types';
import { r } from '../scene';
const O: XY = [0, 0];
const lines = (d: number): Mark[] => {
  const p = polar(3, d), a = Math.min(d, 180 - d);
  return [{ m: 'seg', a: [-3, 0], b: [3, 0], color: 'muted', width: 1.6 }, { m: 'seg', a: [-p[0], -p[1]], b: p, color: 'muted', width: 1.6 },
    { m: 'arrow', a: O, b: [2.3, 0], color: 'a', width: 3 }, { m: 'arrow', a: O, b: polar(2.3, d), color: 'b', width: 3 },
    { m: 'text', at: [1.7, -0.4], text: '\\u{u}', color: 'a' }, { m: 'text', at: polar(2, d + 12), text: '\\u{v}', color: 'b' },
    ...(a > 0 ? [{ m: 'arc', at: O, rpx: 34, from: d <= 90 ? 0 : d, to: d <= 90 ? d : 180, color: 'c' } as Mark] : [])];
};

export default {
  draw: {
    draw1: ({ d }) => lines(d),
  },
  read: {
    read1: ({ d }) => [d === 90 ? r`$~u\cdot~v=0$` : d < 90 ? r`$~u\cdot~v>0$` : r`$~u\cdot~v<0$`],
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
} satisfies GuideBehaviors;
