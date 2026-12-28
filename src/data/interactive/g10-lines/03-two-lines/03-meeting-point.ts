import { type GuideBehaviors } from '../../decode.ts';
import { dot, line } from '../kit';
export default {
  draw: {
    draw1: ({ x }) => [line(2, -3, 'a'), line(-1, 3, 'c'), dot('Q', [x, 3 - x], 'c')],
  },
  read: {
    read1: ({ x }) => [`$2x-3=${2 * x - 3}$`, `$-x+3=${3 - x}$`],
  },
  position: {
    position1: ({ x }) => 2 * x - 3,
  },
} satisfies GuideBehaviors;
