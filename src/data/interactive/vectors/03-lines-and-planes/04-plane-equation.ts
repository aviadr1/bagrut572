import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { go, r, scene, type P3 } from '../scene';
const u: P3 = [1, 0, 1], v: P3 = [0, 1, -1], O: P3 = [0, 0, 0];
const S = scene({ a: go(O, [1.5, u], [1.5, v]), b: go(O, [-1.5, u], [1.5, v]), c: go(O, [1.5, u], [-1.5, v]), d: go(O, [-1.5, u], [-1.5, v]), e: [2, 2, 1.6], f: [-2, -2, 1.6] }, 72, 20);
const pic = (a: number, b: number): Mark[] => [
  S.face([go(O, [1.5, u], [1.5, v]), go(O, [-1.5, u], [1.5, v]), go(O, [-1.5, u], [-1.5, v]), go(O, [1.5, u], [-1.5, v])], 'c'),
  ...S.arrow(O, go(O, [1.3, u]), 'a', '\\u{u}'), ...S.arrow(O, go(O, [1.3, v]), 'e', '\\u{v}'), ...S.arrow(O, [a * 1.3, b * 1.3, 1.3], 'b', '\\u{n}', -1), S.dot(O, 'fg', 4),
];

export default {
  draw: {
    draw1: ({ a, b }) => pic(a, b),
  },
  read: {
    read1: ({ a, b }) => [r`$~n\cdot~u=${a + 1}$, $\quad~n\cdot~v=${b - 1}$`],
  },
} satisfies GuideBehaviors;
