import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const ell = (a: number, b: number, h = 0, d = 0): XY[] => Array.from({ length: 97 }, (_, i): XY => [h + a * Math.cos((i * Math.PI) / 48), d + b * Math.sin((i * Math.PI) / 48)]);

export default {
  draw: {
    draw1: ({ L }) => [{ m: 'poly', pts: ell(L / 2, Math.sqrt((L * L) / 4 - 36)), color: 'a' }, { m: 'seg', a: [6, 9], b: [-6, 0], color: 'b', dash: true }, { m: 'seg', a: [6, 9], b: [6, 0], color: 'c', dash: true }, { m: 'dot', at: [-6, 0], label: 'F_1' }, { m: 'dot', at: [6, 0], label: 'F_2' }, { m: 'dot', at: [6, 9], label: 'P' }],
  },
  predicate: {
    predicate1: ({ L }) => L === 23 || L === 25,
  },
} satisfies GuideBehaviors;
