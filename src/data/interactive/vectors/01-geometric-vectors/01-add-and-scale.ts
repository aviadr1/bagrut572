import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
import { r } from '../scene';
const U: XY = [2, 1], V: XY = [-1, 2];
const walk = (x: number, y: number): Mark[] => {
  const p: XY = [x * U[0], x * U[1]], q: XY = [p[0] + y * V[0], p[1] + y * V[1]];
  return [
    { m: 'arrow', a: [0, 0], b: U, color: 'muted', width: 2 }, { m: 'arrow', a: [0, 0], b: V, color: 'muted', width: 2 },
    { m: 'text', at: [2.1, 1.35], text: '\\u{u}', color: 'muted' }, { m: 'text', at: [-1.35, 2.1], text: '\\u{v}', color: 'muted' },
    ...(x ? [{ m: 'arrow', a: [0, 0], b: p, color: 'a', width: 3.5 } as Mark] : []),
    ...(y ? [{ m: 'arrow', a: p, b: q, color: 'c', width: 3.5 } as Mark] : []),
    { m: 'dot', at: q, color: 'b', r: 6 },
    { m: 'dot', at: [5, 0], color: 'd', r: 8, hollow: true }, { m: 'text', at: [5, -0.9], text: 'T', color: 'd' },
  ];
};

export default {
  draw: {
    draw1: ({ x, y }) => walk(x, y),
  },
  read: {
    read1: ({ x, y }) => [r`המסלול: $${x}\cdot~u+(${y})\cdot~v$`],
  },
} satisfies GuideBehaviors;
