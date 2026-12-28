import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
const par = (p: number, h: number): XY[] => Array.from({ length: 81 }, (_, i): XY => { const y = -h + (2 * h * i) / 80; return [(y * y) / (2 * p), y]; });
const common = (R: number): XY[] => {
  const d = R * R - 16; if (d < 0) return [];
  return [...new Set([3 - Math.sqrt(d), 3 + Math.sqrt(d)])].filter((x) => x >= 0).flatMap((x): XY[] => (x === 0 ? [[0, 0]] : [[x, 2 * Math.sqrt(x)], [x, -2 * Math.sqrt(x)]]));
};

export default {
  draw: {
    draw1: ({ R }) => [{ m: 'seg', a: [-1, -9], b: [-1, 12], color: 'c', dash: true }, { m: 'poly', pts: par(2, 11), color: 'a' }, { m: 'ring', at: [4, 4], r: R, color: 'b' }, { m: 'dot', at: [1, 0], label: 'F', color: 'b' }, { m: 'dot', at: [4, 4], label: 'P' }],
    draw2: ({ R }) => [{ m: 'poly', pts: par(2, 9), color: 'a' }, { m: 'ring', at: [5, 0], r: R, color: 'b' }, { m: 'dot', at: [5, 0], label: 'C' }, ...common(R).map((at): Mark => ({ m: 'dot', at, color: 'd', r: 6 }))],
  },
} satisfies GuideBehaviors;
