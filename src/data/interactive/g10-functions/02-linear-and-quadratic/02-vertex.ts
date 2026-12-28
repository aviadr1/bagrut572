import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f = (x: number) => (x * x) / 2 - 3 * x + 2.5;

export default {
  draw: {
    draw1: ({ q }): Mark[] => [{ m: 'fn', f, color: 'a' }, { m: 'dot', at: [-1, 6], color: 'c' }, { m: 'seg', a: [-1, 6], b: [q, f(q)], color: 'muted', dash: true }, { m: 'seg', a: [(q - 1) / 2, -4], b: [(q - 1) / 2, 9], color: 'b', dash: true }],
  },
  read: {
    read1: ({ q }) => [r`$Q$ בגובה $${f(q)}$`, r`האמצע בין הנקודות: $x=${(q - 1) / 2}$`],
  },
  position: {
    position1: ({ q }) => f(q),
  },
} satisfies GuideBehaviors;
