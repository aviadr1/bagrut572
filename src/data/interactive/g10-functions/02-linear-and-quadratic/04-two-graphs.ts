import { type GuideBehaviors, curveOf } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f = (x: number) => x * x - 2 * x - 3, g = (x: number) => 2 * x + 2;
const graphs: Mark[] = [{ m: 'fn', f, color: 'a' }, { m: 'fn', f: g, color: 'c' }, { m: 'text', at: [-1.6, 6.4], text: 'f', color: 'a' }, { m: 'text', at: [3, 9.6], text: 'g', color: 'c' }];

export default {
  curve: {
    curve1: curveOf(graphs[0]),
    curve2: curveOf(graphs[1]),
  },
  draw: {
    draw1: ({ t }) => [...graphs, { m: 'seg', a: [t, f(t)], b: [t, g(t)], color: 'b', width: 5 }],
  },
  read: {
    read1: ({ t }) => [r`$f(${t})=${f(t)}$, $\;g(${t})=${g(t)}$`],
  },
  predicate: {
    predicate1: ({ t }) => t === -1 || t === 5,
    predicate2: ({ t }) => t > 5 || t < -1,
  },
} satisfies GuideBehaviors;
