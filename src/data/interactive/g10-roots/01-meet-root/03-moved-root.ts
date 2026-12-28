import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const at = (p: number, k: number, a = 1) => (x: number) => a * Math.sqrt(x - p) + k;
const sg = (v: number) => (v < 0 ? `${v}` : `+${v}`);

export default {
  curve: {
    curve1: at(0, 0),
    curve2: at(-4, 0),
    curve3: (x) => Math.sqrt(x),
    curve4: (x) => Math.sqrt(-x),
    curve5: (x) => -Math.sqrt(x),
    curve6: at(1, 2),
  },
  draw: {
    draw1: ({ p, k }) => [{ m: 'fn', f: at(3, -2), from: 3, color: 'b', dash: true }, { m: 'fn', f: at(p!, k!), from: p, color: 'a' }] as Mark[],
  },
  read: {
    read1: ({ p, k }) => [r`$y=\sqrt{x${sg(-p!)}}${sg(k!)}$`.replace('+0}', '}').replace('+0$', '$').replace('-0}', '}')],
  },
} satisfies GuideBehaviors;
