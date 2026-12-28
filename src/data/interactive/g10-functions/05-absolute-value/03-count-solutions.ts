import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const { abs } = Math;
const f = (x: number) => (x * x - 2 * x - 8) / 3;
const g = (x: number) => abs(f(x));
const lineAt = (k: number): Mark => ({ m: 'seg', a: [-5, k], b: [7, k], color: 'b' });
const meet = (k: number): Mark[] => [9 + 3 * k, 9 - 3 * k].flatMap((d) => (d < 0 ? [] : d === 0 ? [1] : [1 - Math.sqrt(d), 1 + Math.sqrt(d)])).filter((x, i, a) => k >= 0 && a.indexOf(x) === i).map((x): Mark => ({ m: 'dot', at: [x, k], color: 'd' }));
const count = (k: number) => meet(k).length;

export default {
  draw: {
    draw1: ({ k }): Mark[] => [{ m: 'fn', f: g, color: 'a' }, lineAt(k!), ...meet(k!)],
  },
  read: {
    read1: ({ k }) => [r`$|f(x)|=${k}$`, `מפגשים: ${count(k!)}`],
  },
  position: {
    position1: () => 6,
  },
  curve: {
    curve1: g,
  },
} satisfies GuideBehaviors;
