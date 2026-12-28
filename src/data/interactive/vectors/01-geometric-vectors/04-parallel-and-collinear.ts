import { type GuideBehaviors } from '../../decode.ts';
import { r } from '../scene';
export default {
  draw: {
    draw1: ({ y }) => [{ m: 'arrow', a: [0, 0], b: [2, 1], color: 'a', width: 3.5 }, { m: 'text', at: [2.3, 1.2], text: '\\u{a}', color: 'a' }, { m: 'arrow', a: [0, 0], b: [-4, y], color: 'b', width: 3.5 }],
  },
  read: {
    read1: ({ y }) => [r`$~b=(-4,${y})$`],
  },
} satisfies GuideBehaviors;
