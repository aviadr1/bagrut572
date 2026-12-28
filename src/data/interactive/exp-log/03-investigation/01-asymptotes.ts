import { type GuideBehaviors } from '../../decode.ts';
import { flat, fn, vert } from '../marks';
const f = (x: number) => (4 * Math.exp(x) + 10) / (Math.exp(x) - 5);

export default {
  draw: {
    draw1: ({ k }) => [vert(Math.log(5), [-7, 13]), flat(k, [-5, 8], 'b'), fn(f)],
  },
  read: {
    read1: ({ k }) => [`$y=${k}$`],
  },
} satisfies GuideBehaviors;
