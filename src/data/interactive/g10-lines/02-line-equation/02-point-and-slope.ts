import { type GuideBehaviors } from '../../decode.ts';
import { dot, line } from '../kit';
export default {
  draw: {
    draw1: ({ m, b }) => [line(m, b, 'c'), dot('P', [-2, 3]), dot('Q', [2, 1])],
  },
  read: {
    read1: ({ m, b }) => [`$y=${m === 0 ? '' : `${m === 1 ? '' : m === -1 ? '-' : m}x`}${b === 0 && m !== 0 ? '' : b < 0 ? b : `${m === 0 ? '' : '+'}${b}`}$`],
  },
} satisfies GuideBehaviors;
