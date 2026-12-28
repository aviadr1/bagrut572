import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const { abs } = Math;
const f = (x: number) => (x * x - 4 * x - 5) / 3;
const axis = (h: number): Mark => ({ m: 'seg', a: [-4, h], b: [8, h], color: 'b', dash: true });

export default {
  draw: {
    draw1: ({ h }): Mark[] => [{ m: 'fn', f, color: 'muted' }, { m: 'fn', f, from: -4, to: -1, color: 'a' }, { m: 'fn', f, from: 5, to: 8, color: 'a' }, { m: 'fn', f: (x) => (f(x) * -h!) / 3, from: -1, to: 5, color: 'a' }],
    draw2: ({ k }): Mark[] => [{ m: 'fn', f: (x) => f(x) + k!, color: 'muted', dash: true }, { m: 'fn', f: (x) => abs(f(x) + k!), color: 'a' }, axis(0)],
  },
  read: {
    read1: ({ h }) => [r`$V(2,${h})$`],
    read2: ({ k }) => [r`הקודקוד לפני הקיפול בגובה $${-3 + k!}$`],
  },
  position: {
    position1: () => 2,
  },
  curve: {
    curve1: (x) => abs(f(x)),
  },
} satisfies GuideBehaviors;
