import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const ell = (a: number, b: number, h = 0, d = 0): XY[] => Array.from({ length: 97 }, (_, i): XY => [h + a * Math.cos((i * Math.PI) / 48), d + b * Math.sin((i * Math.PI) / 48)]);
const f2: XY = [6, 0];

export default {
  draw: {
    draw1: ({ R }) => [{ m: 'poly', pts: ell(10, 8), color: 'a' }, { m: 'ring', at: f2, r: R, color: 'b' }, { m: 'dot', at: [-6, 0], label: 'F_1' }, { m: 'dot', at: f2, label: 'F_2' }],
  },
  predicate: {
    predicate1: ({ R }) => R === 4 || R === 16,
  },
} satisfies GuideBehaviors;
