import { type GuideBehaviors } from '../../decode.ts';
import { asMarks, tree } from '../../../topics/g10-probability/figs';
const r = String.raw;
const people = (n: number, a: number, b: number) => tree([{ p: `${n}%`, t: 'ים', kids: [{ p: `${a}%`, t: 'נרטב' }, { p: `${100 - a}%`, t: 'יבש' }] }, { p: `${100 - n}%`, t: 'הר', kids: [{ p: `${b}%`, t: 'נרטב' }, { p: `${100 - b}%`, t: 'יבש' }] }], '', [n * a, n * (100 - a), (100 - n) * b, (100 - n) * (100 - b)].map((v) => String(v / 100)));

export default {
  draw: {
    draw1: ({ n, a, b }) => asMarks(people(n, a, b)),
  },
  read: {
    read1: ({ n, a, b }) => [r`נרטבו: $${(n * a) / 100}+${((100 - n) * b) / 100}=${(n * a + (100 - n) * b) / 100}$`],
  },
  predicate: {
    predicate1: ({ n, a, b }) => n * a + (100 - n) * b === 5000,
    predicate2: ({ n, a, b }) => n * a + (100 - n) * b > 5000,
  },
} satisfies GuideBehaviors;
