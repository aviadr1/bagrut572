import { describe, expect, it } from 'vitest';
import { mathLines, type MathPart } from '../src/lib/math-lines';
const part = (width: number, end: MathPart['end'] = 'none', depth = 0): MathPart => ({ width, end, depth });
describe('lines of a long formula', () => {
  it('one line when it fits', () => expect(mathLines([part(50, 'relation'), part(40)], 100)).toEqual([]));
  it('after a relation rather than after a plus', () => expect(mathLines([part(40, 'relation'), part(30, 'operator'), part(40)], 100)).toEqual([0]));
  it('not inside brackets when there is another way', () => expect(mathLines([part(30, 'operator'), part(40, 'operator', 1), part(20, 'relation'), part(40)], 100)).toEqual([2]));
  it('inside brackets when nothing else fits', () => expect(mathLines([part(80, 'operator', 1), part(80)], 100)).toEqual([0]));
  it('no lonely result on the last line', () => expect(mathLines([part(20, 'relation'), part(40, 'relation'), part(35, 'relation'), part(10)], 100)).toEqual([1]));
  it('a part wider than the line stands alone', () => expect(mathLines([part(20, 'relation'), part(150, 'relation'), part(20)], 100)).toEqual([0, 1]));
  it('every line fits, for many formulas', () => {
    for (let s = 1; s < 200; s++) {
      const parts = Array.from({ length: 2 + (s % 9) }, (_, i) => part(10 + ((s * 37 + i * 53) % 85), (['relation', 'operator', 'arrow'] as const)[(s + i) % 3], (s * i) % 2));
      const cuts = mathLines(parts, 100); let from = 0;
      for (const end of [...cuts, parts.length - 1]) { expect(parts.slice(from, end + 1).reduce((w, p) => w + p.width, 0)).toBeLessThanOrEqual(100.5); from = end + 1; }
      expect(from).toBe(parts.length);
    }
  });
});
