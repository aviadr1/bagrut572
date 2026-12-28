import { type GuideBehaviors } from '../../decode.ts';
import { dot, line } from '../kit';
export default {
  draw: {
    draw1: ({ b }) => [line(-0.5, -1, 'muted'), line(-0.5, b, 'a'), dot('T', [2, 3], 'c')],
  },
  read: {
    read1: ({ b }) => [`$y=-\\frac12x${b === 0 ? '' : b < 0 ? b : `+${b}`}$`],
  },
} satisfies GuideBehaviors;
