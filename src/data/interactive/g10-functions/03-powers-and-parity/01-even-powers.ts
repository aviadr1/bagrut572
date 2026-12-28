import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
const r = String.raw;
const round = (v: number) => Math.round(v * 1000) / 1000;

export default {
  draw: {
    draw1: ({ t }): Mark[] => [{ m: 'fn', f: (x) => x ** 2, color: 'a' }, { m: 'fn', f: (x) => x ** 6, color: 'c' }, { m: 'seg', a: [t, 0], b: [t, Math.max(t ** 2, t ** 6)], color: 'muted', dash: true }, { m: 'dot', at: [t, t ** 2], color: 'a' }, { m: 'dot', at: [t, t ** 6], color: 'c' }],
  },
  read: {
    read1: ({ t }) => [r`$x^2\approx${round(t ** 2)}$`, r`$x^6\approx${round(t ** 6)}$`],
  },
} satisfies GuideBehaviors;
