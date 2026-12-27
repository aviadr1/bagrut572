import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/analytic/03-ellipse.story';

describe('the story of the string', () => {
  it('distance to the sun through the year', () => {
    expect(s.SUN_ROWS.map((m) => s.sunDistance(m).toFixed(1))).toEqual(['147.1', '149.6', '152.1', '149.6']);
    const all = s.MONTHS.map((_, m) => s.sunDistance(m)); expect(all.indexOf(Math.min(...all))).toBe(0); expect(all.indexOf(Math.max(...all))).toBe(6); expect((all[6]! / all[0]! - 1) * 100).toBeCloseTo(3.4, 1);
  });
  it('Halley: drawn orbit has the sun at a focus, 0.59 at the near end and 35 at the far end', () => { const [a, b, c] = [17.74, 4.52, 17.15]; expect(Math.sqrt(a * a - b * b)).toBeCloseTo(c, 1); expect(a - c).toBeCloseTo(0.59, 2); expect(Math.round(a + c)).toBe(35); });
  it('the string is 10 everywhere', () => {
    expect(s.GAPS.map(s.halfHeight)).toEqual([3, 4, 5]);
    for (const g of [0, 3, 8, 9]) for (const t of [0, 1, 2.5]) { const x = 5 * Math.cos(t), y = s.halfHeight(g) * Math.sin(t); expect(Math.hypot(x - g / 2, y) + Math.hypot(x + g / 2, y)).toBeCloseTo(10, 9); }
  });
  it('area by strips', () => { for (const k of s.SQUASH) { let sum = 0; const n = 20000; for (let i = 0; i < n; i++) { const x = -5 + ((i + 0.5) * 10) / n; sum += (2 * k * Math.sqrt(25 - x * x) * 10) / n; } expect(sum).toBeCloseTo(s.areaAt(k), 2); } expect(s.areaAt(1).toFixed(2)).toBe('78.54'); expect(s.areaAt(0.6).toFixed(2)).toBe('47.12'); });
  it('self-check', () => { const c = Math.sqrt(169 - 25); expect(c).toBe(12); for (const t of [0.4, 2]) { const x = 13 * Math.cos(t), y = 5 * Math.sin(t); expect(Math.hypot(x - c, y) + Math.hypot(x + c, y) + 2 * c).toBeCloseTo(50, 9); } });
  it('replies', () => checkReplies({
    season: (['', 'near', 'far', 'same'] as const).flatMap((g) => [s.seasonReply(g, [3]), s.seasonReply(g, [0, 3, 6])]),
    pin: (['', 'round', 'long', 'small'] as const).flatMap((g) => [s.pinReply(g, [8]), s.pinReply(g, [8, 6, 0])]),
    area: (['', 'k', 'kk', 'same'] as const).flatMap((g) => [s.areaReply(g, [1]), s.areaReply(g, [1, 0.6])]),
  }));
});
