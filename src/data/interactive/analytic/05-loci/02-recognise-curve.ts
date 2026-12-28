import { type GuideBehaviors } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
const curve = (k: number): Mark[] => {
  if (k > 0) return [{ m: 'poly', color: 'a', pts: Array.from({ length: 97 }, (_, i): XY => [(4 / Math.sqrt(k)) * Math.cos((i * Math.PI) / 48), 4 * Math.sin((i * Math.PI) / 48)]) }];
  return [1, -1].map((s): Mark => ({ m: 'poly', color: 'a', pts: Array.from({ length: 81 }, (_, i): XY => { const x = -15 + (3 * i) / 8; return [x, s * Math.sqrt(16 - k * x * x)]; }) }));
};

export default {
  draw: {
    draw1: ({ k }) => curve(k),
  },
} satisfies GuideBehaviors;
