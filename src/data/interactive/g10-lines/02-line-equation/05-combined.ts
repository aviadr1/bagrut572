import { type GuideBehaviors } from '../../decode.ts';
import { line, poly } from '../kit';
export default {
  draw: {
    draw1: ({ a }) => [poly([[0, 0], [a, 0], [0, 4]]), line(-4 / a, 4, 'c')],
  },
  read: {
    read1: ({ a }) => [`הניצבים: $4$ ו־$${a}$`],
  },
} satisfies GuideBehaviors;
