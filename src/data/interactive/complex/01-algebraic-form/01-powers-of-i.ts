import { type GuideBehaviors } from '../../decode.ts';
import { polar, type Mark } from '../../types';
const r = String.raw;
const mod4 = (n: number) => ((n % 4) + 4) % 4;
const VALUE = ['1', 'i', '-1', '-i'];
const axes: Mark[] = [{ m: 'seg', a: [-1.7, 0], b: [1.7, 0], color: 'muted', width: 1 }, { m: 'seg', a: [0, -1.4], b: [0, 1.4], color: 'muted', width: 1 }];
const stations: Mark[] = [
  ...axes,
  { m: 'ring', at: [0, 0], r: 1, dash: true },
  ...VALUE.map((t, k): Mark => ({ m: 'dot', at: polar(1, 90 * k), color: 'muted', r: 4 })),
  { m: 'text', at: [1.35, 0.12], text: '1' }, { m: 'text', at: [0.25, 1.22], text: 'i' },
  { m: 'text', at: [-1.35, 0.12], text: '−1' }, { m: 'text', at: [0.28, -1.32], text: '−i' },
];

export default {
  draw: {
    draw1: ({ n }) => [...stations, { m: 'arrow', a: [0, 0], b: polar(1, 90 * n), color: 'b' }, { m: 'dot', at: polar(1, 90 * n), color: 'b' }],
    draw2: ({ n }) => [...stations, { m: 'arrow', a: [0, 0], b: polar(1, 90 * n), color: 'b' }, { m: 'dot', at: polar(1, 90 * n), color: 'b' }, { m: 'arrow', a: [0, 0], b: polar(1.4, -450), color: 'c', dash: true }],
  },
  read: {
    read1: ({ n }) => [r`$i^{${n}}$, $\quad$ סיבובים שלמים: $${Math.floor(n / 4)}$, ועוד $${n % 4}$ רבעים`],
    read2: ({ n }) => [r`$i^{${n}}=${VALUE[mod4(n)]}$`],
  },
  predicate: {
    predicate1: ({ n }) => n > 4 && n % 4 === 3,
    predicate2: ({ n }) => n % 4 === 1,
    predicate3: ({ n }) => n % 4 === 2,
    predicate4: ({ n }) => n % 4 === 0,
    predicate5: ({ n }) => n > 0 && mod4(n) === 3,
    predicate6: ({ n }) => mod4(n) === 3,
  },
} satisfies GuideBehaviors;
