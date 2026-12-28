import { type GuideBehaviors } from '../../decode.ts';
import { polar, type Mark } from '../../types';
import { r } from '../scene';
const pair = (t: number): Mark[] => {
  const e = polar(3, t);
  return [
    { m: 'arrow', a: [0, 0], b: [4, 0], color: 'a', width: 3.5 }, { m: 'text', at: [4.35, -0.1], text: '\\u{u}', color: 'a' },
    { m: 'arrow', a: [0, 0], b: e, color: 'b', width: 3.5 },
    { m: 'seg', a: e, b: [e[0], 0], color: 'muted', dash: true }, { m: 'seg', a: [0, 0], b: [e[0], 0], color: 'e', width: 6 },
    ...(t > 0 ? [{ m: 'arc', at: [0, 0], from: 0, to: t, color: 'c', label: '\u03b1' } as Mark] : []),
  ];
};

export default {
  draw: {
    draw1: ({ t }) => pair(t),
  },
  read: {
    read1: ({ t }) => [r`$~u\cdot~v\approx${Math.round(1200 * Math.cos((t * Math.PI) / 180)) / 100 + 0}$`],
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
} satisfies GuideBehaviors;
