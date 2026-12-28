import { type GuideBehaviors } from '../../decode.ts';
import { polar, type Mark, type XY } from '../../types';
const O: XY = [0, 0];
const tilt = (g: number): Mark[] => {
  const p = polar(2.8, 90 - g);
  return [{ m: 'poly', pts: [[-2.6, -0.7], [2.2, -0.7], [3.2, 0.7], [-1.6, 0.7]], close: true, fill: true, color: 'muted' }, { m: 'arrow', a: O, b: [0, 2.6], color: 'd', width: 2.6 }, { m: 'text', at: [-0.3, 2.3], text: '\\u{n}', color: 'd' },
    ...(g > 0 ? [{ m: 'seg', a: O, b: [p[0], 0], color: 'c', width: 2.2, dash: true } as Mark, { m: 'arc', at: O, rpx: 38, from: 90 - g, to: 90, color: 'd' } as Mark] : []),
    ...(g < 90 && g > 0 ? [{ m: 'seg', a: p, b: [p[0], 0], color: 'muted', width: 1.2, dash: true } as Mark] : []), { m: 'arrow', a: O, b: p, color: 'a', width: 3 }, { m: 'dot', at: O, color: 'fg', r: 4 }];
};

export default {
  draw: {
    draw1: ({ g }) => tilt(g),
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
} satisfies GuideBehaviors;
