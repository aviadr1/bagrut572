import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const rt = (f: (x: number) => number) => (x: number) => Math.sqrt(f(x));

export default {
  draw: {
    draw1: ({ c }) => {
          const e = c! < 0 ? Math.sqrt(-c!) : 0, f = (x: number) => x * x + c!;
          return [{ m: 'fn', f, color: 'muted', dash: true }, { m: 'fn', f: rt(f), to: -e, color: 'a' }, { m: 'fn', f: rt(f), from: e, color: 'a' }, ...(e ? [{ m: 'seg' as const, a: [-e, 0] as [number, number], b: [e, 0] as [number, number], color: 'b' as const, width: 5 }] : [])] as Mark[];
        },
  },
  read: {
    read1: ({ c }) => [r`גובה הקודקוד של הפרבולה: $${c}$`, c! < 0 ? r`רוחב הרווח: $${Math.round(200 * Math.sqrt(-c!)) / 100}$` : 'אין רווח'],
  },
  curve: {
    curve1: (x) => 0.5 * x * x + 1,
    curve2: (x) => 0.5 * x * x - 2,
    curve3: (x) => 4 - x * x,
    curve4: (x) => -0.4 * x * x - 0.6,
  },
} satisfies GuideBehaviors;
