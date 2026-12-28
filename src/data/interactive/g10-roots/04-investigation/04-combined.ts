import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const F = (x: number) => Math.sqrt(x) * 2 - x / 2;

export default {
  curve: {
    curve1: (x) => 1 / Math.sqrt(x) - 0.5,
    curve2: (x) => 1 - 1 / Math.sqrt(x),
    curve3: (x) => 1 + 1 / Math.sqrt(x),
  },
  draw: {
    draw1: ({ p, q }) => [{ m: 'fn', f: F, from: 0, color: 'muted', dash: true }, { m: 'fn', f: (x) => F(x - p!) + q!, from: p, color: 'a' }, { m: 'dot', at: [p!, q!], color: 'a' }, { m: 'dot', at: [p! + 4, q! + 2], color: 'a' }, { m: 'dot', at: [7, -1], color: 'c', hollow: true, r: 8 }] as Mark[],
  },
  read: {
    read1: ({ p, q }) => [r`מקסימום: $(${p! + 4},\ ${q! + 2})$`, r`קצה: $(${p},\ ${q})$`],
  },
} satisfies GuideBehaviors;
