import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;
const dot2 = (x: number, y: number) => x * x + y * y - 25;
const deg = (x: number, y: number) => (Math.acos(dot2(x, y) / (Math.hypot(x + 5, y) * Math.hypot(x - 5, y))) * 180) / Math.PI;
const ends = (x: number, y: number) => y === 0 && Math.abs(x) === 5;

export default {
  draw: {
    draw1: ({ x, y }) => [{ m: 'seg', a: [-5, 0], b: [5, 0], color: 'muted' }, { m: 'seg', a: [x, y], b: [-5, 0], color: 'b', width: 3 }, { m: 'seg', a: [x, y], b: [5, 0], color: 'c', width: 3 }, { m: 'dot', at: [-5, 0], label: 'A', color: 'b' }, { m: 'dot', at: [5, 0], label: 'B', color: 'c' }],
  },
  read: {
    read1: ({ x, y }) => [ends(x, y) ? 'אין זווית' : r`$\angle APB\approx${Math.round(deg(x, y))}^\circ$`],
  },
  predicate: {
    predicate1: ({ x, y }) => dot2(x, y) === 0 && !ends(x, y),
    predicate2: ({ x, y }) => ends(x, y),
    predicate3: ({ x, y }) => dot2(x, y) < 0,
  },
} satisfies GuideBehaviors;
