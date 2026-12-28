import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { r } from '../scene';
const L = 2.6;
const cut = (d: number): Mark[] => {
  const y = -d / 3;
  return [...[-3, -2, -1, 1, 2, 3].map((g): Mark => ({ m: 'seg', a: [-3.4, g], b: [3.4, g], color: 'muted', width: 0.6, dash: true })), { m: 'seg', a: [-3.4, 0], b: [3.4, 0], color: 'a', width: 3 }, { m: 'seg', a: [-3.4, y], b: [3.4, y], color: 'd', width: 3 },
    { m: 'text', at: [-2.2, 0.25], text: 'd=0', color: 'a' }, { m: 'text', at: [-2.2, y + (y > 0 ? 0.25 : -0.5)], text: `d=${d}`, color: 'd' },
    { m: 'arrow', a: [L, 0], b: [L, 1], color: 'muted', width: 2 }, { m: 'text', at: [L + 0.35, 0.5], text: '\\u{n}', color: 'muted' }, { m: 'seg', a: [0, 0], b: [0, y], color: 'b', width: 2.4, dash: true }];
};

export default {
  draw: {
    draw1: ({ d }) => cut(d),
  },
  read: {
    read1: ({ d }) => [r`המרחק בין שני קווי עזר סמוכים הוא $1$. $d=${d}$`],
  },
  predicate: {
    predicate1: ({ d }) => Math.abs(d) === 6,
    predicate2: ({ d }) => Math.abs(d) === 2,
    predicate3: ({ d }) => Math.abs(d) < 6,
  },
} satisfies GuideBehaviors;
