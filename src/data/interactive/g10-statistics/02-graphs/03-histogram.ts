import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const hist = (lo: number, w: number, f: number[], opts: { gap?: number; show?: boolean; lit?: number[] } = {}): Mark[] => [
  { m: 'seg', a: [lo - w * 0.2, 0], b: [lo + w * (f.length + 0.2), 0], color: 'muted', width: 1.5 },
  ...f.flatMap((v, i): Mark[] => {
    const a = lo + i * w + (opts.gap ?? 0) * w, b = lo + (i + 1) * w - (opts.gap ?? 0) * w;
    return [...(v ? [{ m: 'poly', pts: [[a, 0], [b, 0], [b, v], [a, v]], close: true, fill: true, color: opts.lit?.includes(i) ? 'b' : 'a' } as Mark] : []), ...(opts.show === false ? [] : [{ m: 'text', at: [(a + b) / 2, v], text: String(v), dy: -7, size: 15 } as Mark])];
  }),
  ...Array.from({ length: f.length + 1 }, (_, i): Mark => ({ m: 'text', at: [lo + i * w, 0], text: String(lo + i * w), dy: 19, size: 15, color: 'muted' })),
];
const DATA = [3, 5, 9, 11, 12, 14, 15, 16, 18, 19, 21, 22, 24, 28, 31, 35];
const cut = (w: number) => Array.from({ length: 40 / w }, (_, i) => DATA.filter((v) => v >= i * w && v < (i + 1) * w).length);
const W = [5, 10, 20];

export default {
  draw: {
    draw1: ({ k }) => { const w = W[k!]!; return hist(0, w, cut(w)).filter((m) => m.m !== 'text' || m.dy !== 19 || w > 5 || Number(m.text) % 10 === 0); },
  },
  read: {
    read1: ({ k }) => [r`מספר הקבוצות: $${40 / W[k!]!}$`],
  },
  format: {
    format1: (v) => String(W[v]),
  },
} satisfies GuideBehaviors;
