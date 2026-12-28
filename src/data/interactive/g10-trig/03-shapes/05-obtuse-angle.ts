import { type GuideBehaviors } from '../../decode.ts';
import { polar, type Mark } from '../../types';
import { sin } from '../../../topics/g10-trig/draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ t }) => { const [x, y] = polar(5, t!); const m: Mark[] = [
          { m: 'seg', a: [-5.2, 5 * sin(40)], b: [8.4, 5 * sin(40)], color: 'c', dash: true },
          { m: 'seg', a: [-5.2, 0], b: [0, 0], color: 'muted', dash: true },
          { m: 'poly', pts: [[0, 0], [8, 0], [x, y]], close: true, fill: true, color: 'a' },
          { m: 'seg', a: [x, 0], b: [x, y], color: 'b', width: 3 }, { m: 'arc', at: [0, 0], from: 0, to: t!, color: 'd' },
        ]; return m; },
  },
  read: {
    read1: ({ t }) => [r`הגובה: $${(5 * sin(t!)).toFixed(2)}$, השטח: $${(20 * sin(t!)).toFixed(2)}$`],
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
  predicate: {
    predicate1: ({ t }) => (t ?? 0) <= 90,
    predicate2: ({ t }) => (t ?? 0) < 140,
    predicate3: ({ t }) => (t ?? 0) > 140,
  },
} satisfies GuideBehaviors;
