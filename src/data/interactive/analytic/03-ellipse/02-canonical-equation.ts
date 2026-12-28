import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const ell = (a: number, b: number, h = 0, d = 0): XY[] => Array.from({ length: 97 }, (_, i): XY => [h + a * Math.cos((i * Math.PI) / 48), d + b * Math.sin((i * Math.PI) / 48)]);

export default {
  draw: {
    draw1: ({ a, b }) => [{ m: 'poly', pts: ell(a, b), color: 'a' }, { m: 'dot', at: [a, 0], color: 'b' }, { m: 'dot', at: [0, b], color: 'c' }],
  },
  read: {
    read1: ({ a, b }) => [r`הקצוות: $(\pm${a},0)$ ו־$(0,\pm${b})$`],
  },
} satisfies GuideBehaviors;
