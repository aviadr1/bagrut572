import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const ell = (a: number, b: number, h = 0, d = 0): XY[] => Array.from({ length: 97 }, (_, i): XY => [h + a * Math.cos((i * Math.PI) / 48), d + b * Math.sin((i * Math.PI) / 48)]);

export default {
  draw: {
    draw1: ({ k }) => [{ m: 'ring', at: [0, 0], r: 10, color: 'muted', dash: true }, { m: 'poly', pts: ell(10, 10 * k), color: 'a' }, { m: 'arrow', a: [6, 8], b: [6, 8 * k], color: 'c' }, { m: 'dot', at: [6, 8 * k], color: 'c' }, { m: 'dot', at: [8, 4.8], label: 'T', color: 'b' }],
    draw2: ({ h, d }) => [{ m: 'poly', pts: ell(4, Math.sqrt(7)), color: 'muted', dash: true }, { m: 'poly', pts: ell(4, Math.sqrt(7), h, d), color: 'a' }],
  },
  read: {
    read1: ({ k }) => [r`$(0,10)$ עברה ל־$(0,${Math.round(100 * k) / 10})$`],
  },
  predicate: {
    predicate1: ({ k }) => Math.abs(k - 0.8) < 0.01,
    predicate2: ({ k }) => Math.abs(k - 0.5) < 0.01,
    predicate4: ({ h, d }) => h === -3 || d === 2,
  },
} satisfies GuideBehaviors;
