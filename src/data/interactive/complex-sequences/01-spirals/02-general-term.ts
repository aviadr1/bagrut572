import { type GuideBehaviors } from '../../decode.ts';
import { deg, terms } from '../_kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ m, c }) => [
          ...terms([1, 30], [1.2, 40], 4, { path: false, hollow: true, color: 'c', labels: [] }).map((k) => (k.m === 'dot' ? { ...k, r: 9 } : k)),
          ...terms([1.2 ** (1 + m), 40 + c], [1.2, 40], 4, { path: true, mark: [1] }),
        ],
  },
  read: {
    read1: ({ m, c }) => [r`עבור $n=1$ הנוסחה נותנת $1.2^{${1 + m}}\,\text{cis}\,${40 + c}^\circ$`],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
