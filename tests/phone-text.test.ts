import { describe, expect, it } from 'vitest';
import { niceTicks, phoneTicks, placeText, textWidth, xTickSpots } from '../src/lib/plot/phone-text';

const scene = { width: 560, height: 340, curves: [], dots: [], lines: [] };
describe('text of static plots on phones', () => {
  it('keeps every number that a marked point needs, and at most six others', () => {
    const wide = niceTicks([-4.5, 9.5], 14);
    const phone = phoneTicks(wide, false, [3]);
    expect(phone[0]).toBe(3);
    expect(phone.length).toBeLessThanOrEqual(7);
    expect(phone.every((v) => wide.includes(v) && v !== 0)).toBe(true);
  });
  it('keeps the ticks an author chose, without the number a label already says', () => {
    expect(phoneTicks([1, 2, 9, 10], true, [], [2])).toEqual([1, 9, 10]);
  });
  it('drops numbers that would touch and keeps the first', () => {
    const at = (x: number, text: string) => ({ text, size: 22, optional: true, spots: xTickSpots(x, 170, 22).slice(0, 1) });
    expect(placeText(scene, [at(100, '100'), at(110, '110'), at(200, '200')]).map((t) => t.text)).toEqual(['100', '200']);
  });
  it('moves a number off a curve', () => {
    const [t] = placeText({ ...scene, curves: [[[0, 185], [560, 185]]] }, [{ text: '3', size: 22, optional: true, spots: xTickSpots(200, 170, 22) }]);
    expect(t!.y).toBeLessThan(170);
  });
  it('leaves an optional number out when a curve covers every spot', () => {
    const wall = Array.from({ length: 60 }, (_, i): [number, number][] => [[0, i * 6], [560, i * 6]]);
    expect(placeText({ ...scene, curves: wall }, [{ text: '3', size: 22, optional: true, spots: xTickSpots(200, 170, 22) }])).toEqual([]);
  });
  it('measures wide signs wider than points', () => expect(textWidth('−1', 20)).toBeGreaterThan(textWidth('.1', 20)));
});
