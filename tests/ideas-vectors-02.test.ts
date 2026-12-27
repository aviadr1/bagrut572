import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/vectors/02-dot-product.story';

const sin = (d: number) => Math.sin((d * Math.PI) / 180);
describe('how much two arrows agree', () => {
  it('spot and light', () => {
    expect(s.TILTS.map((t) => Number(s.spot(t).toFixed(1)))).toEqual([10, 11.5, 14.1, 20]); expect(s.TILTS.map((t) => Math.round(s.light(t)))).toEqual([100, 87, 71, 50]);
    for (const t of [20, 50, 90]) expect(s.spot(t) * s.light(t)).toBeCloseTo(1000, 6);
  });
  it('the sun at noon in Israel, latitude 32', () => { const june = 90 - 32 + 23.44; const dec = 90 - 32 - 23.44; expect(june).toBeCloseTo(81.4, 1); expect(dec).toBeCloseTo(34.6, 1); expect(sin(june)).toBeCloseTo(0.99, 2); expect(sin(dec)).toBeCloseTo(0.57, 2); expect(sin(june) / sin(dec)).toBeCloseTo(1.74, 2); });
  it('the product stays 6 on the dashed line', () => { for (const y of [0, 1, 2.5, 4]) { const { len, deg } = s.slide(y); expect(3 * len * Math.cos((deg * Math.PI) / 180)).toBeCloseTo(6, 9); } expect(s.slide(4).len).toBeCloseTo(4.47, 2); expect(s.slide(4).deg).toBeCloseTo(63.4, 1); });
  it('tastes', () => { expect(s.likeness('itai').dot).toBe(5); expect(s.likeness('rona').dot).toBe(5); expect(s.likeness('itai').cos).toBeCloseTo(0.96, 2); expect(s.likeness('rona').cos).toBeCloseTo(0.75, 2); expect(s.likeness('maya').cos).toBeCloseTo(-0.89, 2); });
  it('self-check: |2u-v|', () => { const u = [2, 0]; const v = [3 * Math.cos(Math.PI / 3), 3 * sin(60)]; const d = Math.hypot(2 * u[0]! - v[0]!, 2 * u[1]! - v[1]!); expect(d ** 2).toBeCloseTo(13, 9); expect(d).toBeCloseTo(3.61, 2); expect(Math.sqrt(16 + 9)).toBe(5); });
  it('replies', () => checkReplies({
    lamp: (['', 'a60', 'a45', 'a30'] as const).flatMap((g) => [s.lampReply(g, false), s.lampReply(g, true)]),
    slide: (['', 'up', 'same', 'down'] as const).flatMap((g) => [s.slideReply(g, false), s.slideReply(g, true)]),
    taste: (['', 'itai', 'rona', 'tie'] as const).flatMap((g) => [s.tasteReply(g, false), s.tasteReply(g, true)]),
  }));
});
