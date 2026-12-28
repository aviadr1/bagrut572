import { type GuideBehaviors } from '../../decode.ts';
import { dot, line, poly, r } from '../kit';
const T = [[-1, 5], [-4, -1], [4, 3]] as [number, number][];
const tri = () => [poly(T), dot('A', T[0]!), dot('B', T[1]!), dot('C', T[2]!)];

export default {
  draw: {
    draw1: ({ m }) => [...tri(), line(m, 5 + m, 'c')],
  },
  read: {
    read1: ({ m }) => [r`$m_{BC}=\frac12$`, `$m=${m}$`],
  },
} satisfies GuideBehaviors;
