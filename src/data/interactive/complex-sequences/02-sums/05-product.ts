import { type GuideBehaviors } from '../../decode.ts';
import { at, deg } from '../_kit';
const r = String.raw;

export default {
  draw: {
    draw1: ({ p, t }) => [
          { m: 'arrow', a: [0, 0], b: at([1, 10]), color: 'a' }, { m: 'arrow', a: [0, 0], b: at([2, 40]), color: 'c' }, { m: 'arrow', a: [0, 0], b: at([p, t]), color: 'b' },
          { m: 'text', at: at([1.5, 0]), text: 'a_1' }, { m: 'text', at: at([2.5, 40]), text: 'a_3' },
        ],
  },
  read: {
    read1: ({ p, t }) => [r`$a_1\cdot a_5=${p}\,\text{cis}\,${t + 10}^\circ$`],
  },
  format: {
    format1: deg,
  },
} satisfies GuideBehaviors;
