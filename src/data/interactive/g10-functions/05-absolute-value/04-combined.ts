import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const { abs } = Math;
const f = (x: number) => x * x - 3;

export default {
  curve: {
    curve1: (x) => abs(f(x)) - 2,
    curve2: (x) => abs(f(x) - 2),
    curve3: (x) => abs(f(x) + 2),
  },
  draw: {
    draw1: ({ k }): Mark[] => [{ m: 'fn', f: (x) => f(x) + k!, color: 'muted', dash: true }, { m: 'fn', f: (x) => abs(f(x) + k!), color: 'a' }, { m: 'dot', at: [0, 5], color: 'b' }, { m: 'dot', at: [0, abs(k! - 3)], color: 'a' }],
  },
  read: {
    read1: ({ k }) => [r`$|f(0)${k! < 0 ? '' : '+'}${k}|=${abs(k! - 3)}$`],
  },
} satisfies GuideBehaviors;
