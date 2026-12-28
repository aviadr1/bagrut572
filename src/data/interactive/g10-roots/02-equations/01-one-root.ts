import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f2 = (v: number) => Math.round(v * 100) / 100;

export default {
  draw: {
    draw1: ({ x }) => [
          { m: 'fn', f: (t) => Math.sqrt(t + 10), from: -10, color: 'a' }, { m: 'fn', f: (t) => -Math.sqrt(t + 10), from: -10, color: 'muted', dash: true }, { m: 'fn', f: (t) => t - 2, color: 'b' },
          { m: 'dot', at: [x!, Math.sqrt(x! + 10)], color: 'a' }, { m: 'dot', at: [x!, x! - 2], color: 'b' },
        ] as Mark[],
  },
  read: {
    read1: ({ x }) => [r`$\sqrt{x+10}=${f2(Math.sqrt(x! + 10))}$`, r`$x-2=${x! - 2}$`],
  },
} satisfies GuideBehaviors;
