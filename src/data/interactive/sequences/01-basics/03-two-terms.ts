import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const bars = (q: number): Mark[] => [
  { m: 'seg', a: [3.5, 40], b: [4.5, 40], color: 'b', width: 3 },
  { m: 'text', at: [3.25, 38], text: '40', color: 'b' },
  ...[1, 2, 3, 4].map((n): Mark => ({ m: 'bar', x: n, y: 10 * q ** (n - 2), color: n === 2 || n === 4 ? 'a' : 'muted', label: `a_${n}` })),
];

export default {
  draw: {
    draw1: ({ q }) => (q ? bars(q) : bars(0.001)),
  },
  read: {
    read1: ({ q }) => [q ? r`$a_3=10\cdot q=${10 * q}$, $\quad a_4=10\cdot q^2=${10 * q * q}$` : r`$q=0$ לא מותר בסדרה הנדסית.`],
  },
} satisfies GuideBehaviors;
