import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
const r = String.raw;

export default {
  draw: {
    draw1: ({ r: m, t }) => [
          { m: 'seg', a: [0, 0], b: polar(2.6, -t), color: 'muted', dash: true }, { m: 'arrow', a: [0, 0], b: polar(m, t), color: 'b' },
          { m: 'dot', at: polar(m, -t), color: 'a', label: m === 1 ? undefined : '\\bar{z}' }, { m: 'dot', at: polar(1 / m, -t), color: 'c', r: 4, label: m === 1 ? undefined : '1/z' },
        ],
  },
  read: {
    read1: ({ r: m }) => [r`מרחק הצמוד מהראשית: $${m}$, $\quad$ מרחק ההופכי: $${Math.round(100 / m) / 100}$`],
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
  predicate: {
    predicate1: ({ r: m }) => m === 1,
    predicate2: ({ r: m }) => m === 0.75 || m === 1.25,
    predicate3: ({ r: m }) => m > 1,
    predicate4: ({ r: m }) => m < 1,
  },
} satisfies GuideBehaviors;
