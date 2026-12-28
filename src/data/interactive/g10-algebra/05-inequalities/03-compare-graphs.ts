import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f = (x: number) => x * x - 4 * x + 3, g = (x: number) => x - 1;
const base: Mark[] = [{ m: 'fn', f, color: 'a' }, { m: 'fn', f: g, color: 'b' }, { m: 'text', at: [0.15, 4.4], text: 'f', color: 'a' }, { m: 'text', at: [5.3, 3.6], text: 'g', color: 'b' }];

export default {
  curve: {
    curve1: curveOf(base[0]),
    curve2: curveOf(base[1]),
  },
  draw: {
    draw1: s => [...base, { m: 'seg', a: [s.x, f(s.x)], b: [s.x, g(s.x)], color: f(s.x) > g(s.x) ? 'c' : 'e', width: 4 }],
  },
  read: {
    read1: s => [r`$f(x)-g(x)=${f(s.x) - g(s.x)}$`],
  },
  predicate: {
    predicate1: s => s.x === 2.5,
    predicate2: s => f(s.x) > g(s.x),
    predicate3: s => f(s.x) === g(s.x),
  },
} satisfies GuideBehaviors;
