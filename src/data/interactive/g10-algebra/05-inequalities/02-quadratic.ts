import { type GuideBehaviors } from '../../decode.ts';

const r = String.raw;
const f = (x: number) => x * x - 3 * x - 4;

export default {
  draw: {
    draw1: s => [{ m: 'fn', f, color: 'a' }, { m: 'seg', a: [s.x, 0], b: [s.x, f(s.x)], color: f(s.x) > 0 ? 'c' : 'b', width: 3 }, { m: 'dot', at: [s.x, 0], color: 'fg' }, { m: 'dot', at: [s.x, f(s.x)], color: f(s.x) > 0 ? 'c' : 'b' }],
  },
  read: {
    read1: s => [r`$f(${s.x})=${f(s.x)}$`],
  },
  predicate: {
    predicate1: s => s.x < 0 && f(s.x) > 0,
    predicate2: s => s.x > 0 && f(s.x) > 0,
    predicate3: s => f(s.x) === 0,
    predicate4: s => f(s.x) < 0,
  },
} satisfies GuideBehaviors;
