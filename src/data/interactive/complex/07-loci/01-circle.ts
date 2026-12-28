import { type GuideBehaviors } from '../../decode.ts';
import { alg } from '../kit';
const r = String.raw;
const d = (a: number, b: number) => Math.hypot(a + 2, b - 1);

export default {
  read: {
    read1: ({ a, b }) => [r`$z=${alg(a, b)}$`, r`$|z+2-i|=${Math.round(d(a, b) * 100) / 100}$`],
  },
  predicate: {
    predicate1: ({ a, b }) => Math.abs(d(a, b) - 3) < 1e-9,
    predicate2: ({ a, b }) => Math.abs(Math.hypot(a - 2, b + 1) - 3) < 1e-9,
    predicate3: ({ a, b }) => d(a, b) < 3,
  },
} satisfies GuideBehaviors;
