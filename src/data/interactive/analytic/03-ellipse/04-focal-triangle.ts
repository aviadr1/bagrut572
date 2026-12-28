import { type GuideBehaviors } from '../../decode.ts';
import { type XY } from '../../types';
const r = String.raw;
const ell = (a: number, b: number, h = 0, d = 0): XY[] => Array.from({ length: 97 }, (_, i): XY => [h + a * Math.cos((i * Math.PI) / 48), d + b * Math.sin((i * Math.PI) / 48)]);
const two = (v: number) => String(Math.round(v * 100) / 100);
const up = (x: number) => Math.sqrt(32 * (1 - (x * x) / 81));
const angle = (x: number) => { const y = up(x), m = Math.hypot(x + 7, y), n = Math.hypot(x - 7, y); return (Math.acos((m * m + n * n - 196) / (2 * m * n)) * 180) / Math.PI; };

export default {
  draw: {
    draw1: ({ x }) => [{ m: 'poly', pts: ell(9, Math.sqrt(32)), color: 'a' }, { m: 'seg', a: [x, up(x)], b: [-7, 0], color: 'b', width: 3 }, { m: 'seg', a: [x, up(x)], b: [7, 0], color: 'c', width: 3 }, { m: 'seg', a: [-7, 0], b: [7, 0], color: 'd', width: 3 }, { m: 'dot', at: [-7, 0], label: 'F_1' }, { m: 'dot', at: [7, 0], label: 'F_2' }],
  },
  read: {
    read1: ({ x }) => { const m = Math.hypot(x + 7, up(x)); return [r`$PF_1\approx${two(m)}$ $\quad$ $PF_2\approx${two(18 - m)}$`, r`הזווית: בערך $${Math.round(angle(x))}^\circ$`]; },
  },
  position: {
    position1: ({ x }) => up(x),
  },
  predicate: {
    predicate1: ({ x }) => Math.abs(angle(x) - 90) < 0.8,
    predicate2: ({ x }) => angle(x) > 90 && angle(x) < 96,
    predicate3: ({ x }) => angle(x) > 90,
  },
} satisfies GuideBehaviors;
