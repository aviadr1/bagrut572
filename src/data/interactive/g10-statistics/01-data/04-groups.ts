import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const V = [2, 4, 7, 11, 12, 13, 14, 16, 18, 19, 21, 23, 27, 32, 33, 34, 36, 37, 38, 39];
const W = [5, 10, 20, 40];
const count = (w: number) => Array.from({ length: 40 / w }, (_, i) => V.filter((v) => v >= i * w && v < (i + 1) * w).length);
const hist = (w: number): Mark[] => {
  const f = count(w), top = Math.max(...f), k = 10 / top;
  return [
    { m: 'seg', a: [-1, 0], b: [41, 0], color: 'muted', width: 1.5 },
    ...f.flatMap((v, i): Mark[] => [
      { m: 'poly', pts: [[i * w, 0], [(i + 1) * w, 0], [(i + 1) * w, v * k], [i * w, v * k]], close: true, fill: true, color: 'a' },
      { m: 'text', at: [(i + 0.5) * w, v * k], text: String(v), dy: -7, size: 15 },
    ]),
    ...[0, 10, 20, 30, 40].map((t): Mark => ({ m: 'text', at: [t, 0], text: String(t), dy: 19, size: 15, color: 'muted' })),
  ];
};

export default {
  draw: {
    draw1: ({ k }) => hist(W[k]!),
  },
  read: {
    read1: ({ k }) => [r`מספר הקבוצות: $${40 / W[k]!}$`],
  },
  format: {
    format1: (v) => String(W[v]),
  },
} satisfies GuideBehaviors;
