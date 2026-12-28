import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { r, scene, type Points } from '../scene';
const floor: Points = { P: [2.6, -2.6, 0], Q: [2.6, 2.6, 0], R: [-2.6, 2.6, 0], T: [-2.6, -2.6, 0], top: [0, 0, 3.4] };
const F = scene(floor, 25, 24);
const pole = (p: number, q: number): Mark[] => [
  F.face(['P', 'Q', 'R', 'T'], 'muted'), F.seg([-2.2, 0, 0], [2.2, 0, 0], { color: 'a' }), F.seg([-1.7, -1.7, 0], [1.7, 1.7, 0], { color: 'c' }),
  { m: 'text', at: [F.at([2.2, 0, 0])[0] + 0.05, F.at([2.2, 0, 0])[1] - 0.45], text: '\\u{a}', color: 'a' }, { m: 'text', at: [F.at([1.7, 1.7, 0])[0] + 0.3, F.at([1.7, 1.7, 0])[1] - 0.2], text: '\\u{b}', color: 'c' },
  ...(p || q ? [F.seg([0, 0, 0], [0, 0, 2.6], { color: 'muted', dash: true, width: 1.5 })] : []),
  { m: 'arrow', a: F.at([0, 0, 0]), b: F.at([p * 0.8, q * 0.8, 2.6]), color: 'b', width: 5 }, F.dot([0, 0, 0], 'fg', 4),
];

export default {
  draw: {
    draw1: ({ p, q }) => pole(p, q),
  },
  read: {
    read1: ({ p, q }) => [r`$~n\cdot~a=${p}$, $\quad~n\cdot~b=${p + q}$`],
  },
  predicate: {
    predicate1: ({ p, q }) => p + q === 0,
  },
} satisfies GuideBehaviors;
