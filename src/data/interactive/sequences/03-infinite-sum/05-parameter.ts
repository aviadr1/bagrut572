import { type GuideBehaviors } from '../../decode.ts';
import { f } from '../draw';
const r = String.raw;

export default {
  read: {
    read1: ({ x }) => [r`$q=\dfrac{${x < 0 ? `(${x})` : x}-2}{3}\approx${f((x - 2) / 3)}$`],
  },
} satisfies GuideBehaviors;
