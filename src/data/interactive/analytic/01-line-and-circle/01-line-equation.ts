import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;
const slope = (x: number, y: number) => (x === 0 ? r`\text{אין}` : String(Math.round((y / x) * 100) / 100));

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'arrow', a: [0, 0], b: [3, 1], color: 'a', width: 3 }, { m: 'text', at: [3.4, 1.3], text: 'A' }, { m: 'arrow', a: [0, 0], b: [x, y], color: 'b', width: 3 }],
  },
  read: {
    read1: ({ x, y }) => [r`שיפוע $OA$: $\frac13$. שיפוע $OQ$: $${slope(x, y)}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => 3 * x + y === 0 && x !== 0,
    predicate2: ({ x, y }) => x !== 0 && y === 3 * x,
    predicate3: ({ x, y }) => x !== 0 && 3 * y === -x,
    predicate4: ({ x, y }) => 3 * y === x,
    predicate5: ({ x, y }) => Math.abs(3 * x + y) <= 2,
  },
} satisfies GuideBehaviors;
