import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f = (x: number) => x * x - 2 * x - 2;
const w = (x: number) => (x ** 3 - 12 * x) / 8;

export default {
  draw: {
    draw1: ({ k }): Mark[] => [{ m: 'fn', f, color: 'muted' }, { m: 'fn', f: (x) => f(x) + k!, color: 'a' }, { m: 'dot', at: [3, -1], color: 'b' }, { m: 'dot', at: [3, f(3) + k!], color: 'a' }],
    draw2: ({ k }): Mark[] => [{ m: 'fn', f: w, color: 'muted' }, { m: 'fn', f: (x) => w(x) + k!, color: 'a' }, { m: 'dot', at: [-2, 2 + k!], color: 'd' }, { m: 'dot', at: [2, -2 + k!], color: 'c' }],
  },
  read: {
    read1: ({ k }) => [r`$g(x)=f(x)${k! < 0 ? '' : '+'}${k}$`, r`$g(3)=${f(3) + k!}$`],
    read2: ({ k }) => [r`מקסימום בגובה $${2 + k!}$`, r`מינימום בגובה $${-2 + k!}$`],
  },
  predicate: {
    predicate2: ({ k }) => Math.abs(k!) === 2,
    predicate3: ({ k }) => Math.abs(k!) < 2,
  },
} satisfies GuideBehaviors;
