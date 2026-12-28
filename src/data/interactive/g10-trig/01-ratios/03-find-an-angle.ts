import { type GuideBehaviors } from '../../decode.ts';
import { polar } from '../../types';
import { sin } from '../../../topics/g10-trig/draw';
const r = String.raw;

export default {
  draw: {
    draw1: ({ t }) => { const [x, y] = polar(10, t!); return [
          { m: 'seg', a: [-0.5, 7], b: [10.5, 7], color: 'c', dash: true }, { m: 'text', at: [0.1, 7.35], text: '7', color: 'c' },
          { m: 'poly', pts: [[0, 0], [x, 0], [x, y]], close: true, fill: true, color: 'a' }, { m: 'seg', a: [x, 0], b: [x, y], color: 'b', width: 3.5 }, { m: 'arc', at: [0, 0], from: 0, to: t!, color: 'd' },
        ]; },
  },
  read: {
    read1: ({ t }) => [r`$\sin${t}^\circ\approx${sin(t!).toFixed(3)}$`],
  },
  format: {
    format1: (v) => `${v}^\\circ`,
  },
  predicate: {
    predicate1: ({ t }) => (t ?? 0) < 43,
    predicate2: ({ t }) => (t ?? 0) > 45,
  },
} satisfies GuideBehaviors;
