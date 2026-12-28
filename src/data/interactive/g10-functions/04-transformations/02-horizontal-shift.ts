import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const f = (x: number) => x * x - 3;
const sg = (v: number) => (v < 0 ? String(v) : `+${v}`);

export default {
  draw: {
    draw1: ({ p }): Mark[] => [{ m: 'fn', f, color: 'muted' }, { m: 'fn', f: (x) => f(x - p!), color: 'a' }],
    draw2: ({ p }): Mark[] => [{ m: 'fn', f: (x) => (x - 3) ** 2 - 2, color: 'muted' }, { m: 'fn', f: (x) => (x - 3 - p!) ** 2 - 2, color: 'a' }, { m: 'seg', a: [3 + p!, -4.5], b: [3 + p!, 4.5], color: 'b', dash: true }],
  },
  read: {
    read1: ({ p }) => [r`הקודקוד $(${p},-3)$`, r`הסוגריים ב־$x=${p}$: $${p}+4=${p! + 4}$`],
    read2: ({ p }) => [r`$g(x)=f(x${sg(-p!)})$`, r`ציר הסימטריה: $x=${3 + p!}$`],
  },
  position: {
    position1: () => -3,
  },
} satisfies GuideBehaviors;
