import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const rad = (t: number) => (t * Math.PI) / 180;
const pOf = (t: number): XY => [4 * Math.cos(rad(t)), 4 * Math.sin(rad(t))];
const mOf = (t: number): XY => [4 + 2 * Math.cos(rad(t)), 2 + 2 * Math.sin(rad(t))];

export default {
  draw: {
    draw1: ({ t }) => [{ m: 'ring', at: [0, 0], r: 4, color: 'a' }, { m: 'poly', pts: Array.from({ length: Math.round(t / 5) + 1 }, (_, i) => mOf(i * 5)), color: 'b' }, { m: 'seg', a: [8, 4], b: pOf(t), color: 'muted' }, { m: 'dot', at: [8, 4], label: 'A' }, { m: 'dot', at: pOf(t), label: 'P', color: 'a' }, { m: 'dot', at: mOf(t), label: 'M', color: 'b' }],
  },
  format: {
    format1: (v) => r`${v}^\circ`,
  },
} satisfies GuideBehaviors;
