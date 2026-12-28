import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, line, n2 } from '../marks';
const r = String.raw;

export default {
  draw: {
    draw1: ({ t }) => [fn(Math.exp), line(Math.exp(t), t, Math.exp(t)), dot(-1, 0, 'P', 'c'), dot(t, Math.exp(t), 'T')],
  },
  read: {
    read1: ({ t }) => [r`$T\left(${t},\,e^{${t}}\right)$, $\quad f'(${t})\approx${n2(Math.exp(t))}$`],
  },
} satisfies GuideBehaviors;
