import { type GuideBehaviors } from '../../decode.ts';
import { dot, fn, n2, vert } from '../marks';
const r = String.raw;
const f = (x: number) => x * x - 4 * x;

export default {
  curve: {
    curve1: f,
  },
  draw: {
    draw1: ({ b }) => [fn(f, 'muted', { dash: true }), fn(f, 'a', { from: 0, to: b }), vert(b, [0, f(b)]), dot(0, 0), dot(b, f(b), undefined, 'c')],
  },
  read: {
    read1: ({ b }) => [r`בקצה השמאלי: $f(0)=0$`, r`בקצה הימני: $f(${n2(b)})=${n2(f(b))}$`],
  },
} satisfies GuideBehaviors;
