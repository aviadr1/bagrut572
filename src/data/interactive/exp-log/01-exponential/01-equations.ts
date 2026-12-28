import { type GuideBehaviors } from '../../decode.ts';
import { dot, flat, fn } from '../marks';
const r = String.raw;

export default {
  draw: {
    draw1: ({ k }) => [fn(Math.exp), flat(k, [-4, 2.5], 'b'), ...(k > 0 ? [dot(Math.log(k), k)] : [])],
  },
  read: {
    read1: ({ k }) => [r`$e^x=${k}$`],
  },
} satisfies GuideBehaviors;
