import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;
const two = (v: number) => String(Math.round(v * 100) / 100);
const mb = (x: number, y: number) => Math.hypot(x - 4, y);
const sum = (x: number, y: number) => Math.hypot(x + 4, y) + mb(x, y);

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'ring', at: [-4, 0], r: 10, color: 'a' }, { m: 'ring', at: [x, y], r: Math.max(mb(x, y), 0.01), color: 'b', fill: true }, { m: 'seg', a: [x, y], b: [4, 0], color: 'c', width: 3 }, { m: 'seg', a: [x, y], b: [-4, 0], color: 'd', width: 3 }, { m: 'dot', at: [-4, 0], label: 'K' }, { m: 'dot', at: [4, 0], label: 'B', color: 'c' }],
  },
  read: {
    read1: ({ x, y }) => [r`$MB=${two(mb(x, y))}$ $\qquad$ $MK=${two(Math.hypot(x + 4, y))}$`],
  },
  predicate: {
    predicate1: ({ x, y }) => y !== 0 && Math.abs(sum(x, y) - 10) < 0.12,
    predicate2: ({ x, y }) => y === 0 && Math.abs(x) === 5,
    predicate3: ({ x, y }) => sum(x, y) < 10,
  },
} satisfies GuideBehaviors;
