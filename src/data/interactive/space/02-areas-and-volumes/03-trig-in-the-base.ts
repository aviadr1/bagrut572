import { type GuideBehaviors } from '../../decode.ts';
import { polar, type Mark, type XY } from '../../types';
import { num } from '../solid';
const r = String.raw;
const flat = (g: number): Mark[] => {
  const C: XY = [-3.5, -3], A: XY = [6.5, -3], p = polar(7, g), B: XY = [C[0] + p[0], C[1] + p[1]];
  return [
    { m: 'poly', pts: [C, A, B], close: true, fill: true, color: 'a' }, { m: 'seg', a: B, b: [B[0], -3], color: 'b', dash: true },
    { m: 'arc', at: C, from: 0, to: g, color: 'c' }, { m: 'text', at: [1.5, -4], text: '10' }, { m: 'text', at: [(C[0] + B[0]) / 2 - 0.6, (C[1] + B[1]) / 2 + 0.3], text: '7' },
    { m: 'text', at: [-4.1, -3.7], text: 'C' }, { m: 'text', at: [7.1, -3.7], text: 'A' }, { m: 'text', at: [B[0], B[1] + 0.5], text: 'B' },
  ];
};
const B: XY = polar(10, 210), C: XY = polar(10, 330);

export default {
  draw: {
    draw1: ({ g }) => flat(g),
    draw2: ({ t }) => [{ m: 'ring', at: [0, 0], r: 10 }, { m: 'poly', pts: [B, C, polar(10, t)], close: true, fill: true, color: 'a' }, { m: 'dot', at: [0, 0], color: 'c' }, { m: 'text', at: [1, 0.4], text: 'O' }, { m: 'text', at: [-10.2, -6.4], text: 'B' }, { m: 'text', at: [10.2, -6.4], text: 'C' }],
  },
  read: {
    read1: ({ g }) => [r`הגובה לצלע $10$: $${num(7 * Math.sin((g * Math.PI) / 180), 2)}$`, r`השטח: $${num(35 * Math.sin((g * Math.PI) / 180), 2)}$`],
    read2: ({ t }) => { const b = (t + 30) / 2; return [r`$\angle A=60^\circ$`, r`$\angle B=${num(b)}^\circ,\quad\angle C=${num(120 - b)}^\circ$`]; },
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
  predicate: {
    predicate1: ({ t }) => t === 30 || t === 150,
  },
} satisfies GuideBehaviors;
