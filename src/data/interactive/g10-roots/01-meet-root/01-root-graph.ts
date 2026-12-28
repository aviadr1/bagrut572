import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const root: Mark = { m: 'fn', f: (x) => Math.sqrt(x), from: 0, color: 'a' };

export default {
  draw: {
    draw1: ({ x }) => [root, { m: 'seg', a: [0, 3], b: [17, 3], color: 'muted', dash: true }, { m: 'seg', a: [x!, 0], b: [x!, Math.sqrt(x!)], color: 'b' }],
  },
  read: {
    read1: ({ x }) => [r`$x=${x}$`, r`הגובה $${Math.round(Math.sqrt(x!) * 100) / 100}$`],
  },
  position: {
    position1: ({ x }) => Math.sqrt(x!),
  },
} satisfies GuideBehaviors;
