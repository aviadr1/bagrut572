import { describe, expect, it } from 'vitest';
import type { Exercise } from '../src/data/types';
import { byUnit, drawTest, percent } from '../src/lib/quiz';

const item = (unit: string, n: number, level: Exercise['level']): Exercise =>
  ({ id: `${unit}-${n}`, topic: 'space', lesson: 'l', unit, use: 'quiz', level, title: 't', parts: [] });
const bank = ['l/01', 'l/02', 'l/03'].flatMap((u) => [1, 2, 3, 4].map((n) => item(u, n, Math.min(n, 3) as Exercise['level'])));

describe('lesson test', () => {
  it('draws the size asked for, without repeats, from every unit, easy to hard', () => {
    for (let i = 0; i < 50; i++) {
      const t = drawTest(bank, 8);
      expect(new Set(t.map((e) => e.id)).size).toBe(8);
      for (const s of byUnit(t, [])) expect(s.total).toBeGreaterThanOrEqual(2);
      expect(t.map((e) => e.level)).toEqual(t.map((e) => e.level).sort());
    }
  });
  it('handles small and empty banks', () => {
    expect(drawTest(bank.slice(0, 3), 8)).toHaveLength(3);
    expect(drawTest([], 8)).toEqual([]);
    expect(drawTest(Array.from({ length: 10 }, (_, i) => item(`l/${i}`, 1, 1)), 8)).toHaveLength(10);
  });
  it('sums up per unit', () => {
    expect(byUnit([bank[4]!, bank[0]!, bank[1]!], [true, false, true])).toEqual([{ unit: 'l/01', right: 1, total: 2 }, { unit: 'l/02', right: 1, total: 1 }]);
    expect(percent(4, 5)).toBe(80);
  });
});
