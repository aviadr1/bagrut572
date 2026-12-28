import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const par = (p: number, h: number): XY[] => Array.from({ length: 81 }, (_, i): XY => { const y = -h + (2 * h * i) / 80; return [(y * y) / (2 * p), y]; });
const rad = (d: number) => (d * Math.PI) / 180;
const ends = (d: number): [XY, XY] => { const c = Math.cos(rad(d)), s = Math.sin(rad(d)); const at = (k: number): XY => [1.5 + k * c, k * s]; return [at(3 / (1 - c)), at(-3 / (1 + c))]; };
const len = (d: number) => 6 / Math.sin(rad(d)) ** 2;

export default {
  draw: {
    draw1: ({ d }) => { const [A, B] = ends(d); return [{ m: 'seg', a: [-1.5, -9], b: [-1.5, 9], color: 'c', dash: true }, { m: 'poly', pts: par(3, 9), color: 'a' }, { m: 'seg', a: A, b: B, color: 'b', width: 3 }, { m: 'seg', a: A, b: [-1.5, A[1]], color: 'c' }, { m: 'seg', a: B, b: [-1.5, B[1]], color: 'c' }, { m: 'dot', at: A, label: 'A' }, { m: 'dot', at: B, label: 'B' }, { m: 'dot', at: [1.5, 0], label: 'F', color: 'b' }]; },
  },
  read: {
    read1: ({ d }) => { const [A, B] = ends(d); return [r`$x_A+x_B=${(A[0] + B[0]).toFixed(2)}$`, r`$AB=${len(d).toFixed(2)}$`]; },
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
  predicate: {
    predicate1: ({ d }) => Math.abs(d - 90) <= 10,
  },
} satisfies GuideBehaviors;
