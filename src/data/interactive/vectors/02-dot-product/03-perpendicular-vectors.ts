import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
import { r } from '../scene';
const rect = (k: number): Mark[] => {
  const E: XY = [4 * k, 2];
  return [
    { m: 'poly', pts: [[0, 0], [4, 0], [4, 2], [0, 2]], close: true, color: 'muted' }, { m: 'seg', a: [4, 0], b: [0, 2], color: 'a', width: 3 }, { m: 'seg', a: [0, 0], b: E, color: 'b', width: 3 },
    { m: 'text', at: [-0.25, -0.2], text: 'A' }, { m: 'text', at: [4.25, -0.2], text: 'B' }, { m: 'text', at: [4.25, 2], text: 'C' }, { m: 'text', at: [-0.25, 2], text: 'D' },
  ];
};

export default {
  draw: {
    draw1: ({ k }) => rect(k),
  },
  read: {
    read1: ({ k }) => [r`$@AE\cdot@BD=${Math.round((4 - 16 * k) * 100) / 100 + 0}$`],
  },
  position: {
    position1: ({ k }) => 4 * k,
  },
  set: {
    set1: (x) => ({ k: x / 4 }),
  },
} satisfies GuideBehaviors;
