import { type GuideBehaviors } from '../../decode.ts';
import { dot, line, poly, r, seg } from '../kit';
export default {
  draw: {
    draw1: ({ t }) => [line(2, -7.5, 'muted'), poly([[1, 2], [4 + t, 0.5 + 2 * t], [7, -1], [4 - t, 0.5 - 2 * t]]), seg([1, 2], [7, -1], 'd', true), dot('A', [1, 2], 'a'), dot('C', [7, -1], 'a'), dot('D', [4 - t, 0.5 - 2 * t])],
  },
  read: {
    read1: ({ t }) => [r`$AC=\sqrt{45}$`, `$BD=\\sqrt{${20 * t * t}}$`],
  },
  position: {
    position1: ({ t }) => 4 + t,
    position2: ({ t }) => 0.5 + 2 * t,
  },
  set: {
    set1: (x, y) => ({ t: (x - 4 + 2 * (y - 0.5)) / 5 }),
  },
} satisfies GuideBehaviors;
