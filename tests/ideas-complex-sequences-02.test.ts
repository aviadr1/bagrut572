import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { quoted } from './ideas-sequences-tools';
import { abs, p, partialSums, toP } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex-sequences/02-sums.story';

const deg = (nm: number) => (Math.asin(nm / 1600) * 180) / Math.PI;
describe('arrows that cancel', () => {
  it('numbers of the text', () => quoted('complex-sequences/02-sums', [['11.5', s.far(18)], ['16', deg(450)], ['19', deg(532)], ['24', deg(650)], ['0.366', s.gap(10)], ['0.015', s.gap(40)], ['0.60', s.CENTRE.x], ['0.86', s.CENTRE.y], ['0.45', toP(s.SHORT).x], ['0.78', toP(s.SHORT).y], ['0.55', 1 - toP(s.SHORT).x]]));
  it('36 turns of ten degrees come back', () => { expect(s.far(36)).toBeCloseTo(0, 9); expect(Math.max(...Array.from({ length: 36 }, (_, i) => s.far(i + 1)))).toBeCloseTo(s.far(18), 9); });
  it('a path closes after exactly these steps', () => { for (const a of s.ANGLES) { const { n, turns } = s.closes(a); expect(Number.isInteger(turns)).toBe(true); s.walk(a, n).slice(1).forEach((z, i) => expect(abs(z) < 1e-9, `${a} ${i + 1}`).toBe(i + 1 === n)); } expect(s.closes(144)).toEqual({ n: 5, turns: 2 }); });
  it('every step brings the sum closer by the same ratio', () => { for (const n of [1, 5, 12]) expect(s.gap(n + 1) / s.gap(n)).toBeCloseTo(0.9, 9); });
  it('self-check', () => { const z = partialSums(p(4, 0), toP({ r: 1, deg: 60 }), 14)[14]!; expect(z.x).toBeCloseTo(6, 9); expect(z.y).toBeCloseTo(2 * Math.sqrt(3), 9); });
  it('replies', () => checkReplies({ far: s.farReply.all(), close: s.closeReply.all(), end: s.endReply.all() }));
});
