import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const { abs } = Math;

export default {
  draw: {
    draw1: ({ p }): Mark[] => [{ m: 'fn', f: abs, color: 'muted' }, { m: 'fn', f: (x) => abs(x - p!), color: 'a' }, { m: 'dot', at: [-5, 2], color: 'b' }, { m: 'dot', at: [-1, 2], color: 'b' }],
  },
  read: {
    read1: ({ p }) => [r`$f(x)=|x${p! === 0 ? '' : p! > 0 ? -p! : `+${-p!}`}|$`],
  },
  position: {
    position1: () => 0,
  },
  predicate: {
    predicate1: ({ p }) => p === -7 || p === 1,
  },
} satisfies GuideBehaviors;
