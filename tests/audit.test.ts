import { describe, expect, it } from 'vitest';
import { countWords, risesInLevel } from '../scripts/audit/text.mjs';
describe('audit helpers', () => {
  it('counts only the Hebrew prose', () => {
    expect(countWords('---\ntitle: כותרת ארוכה\n---\nimport X from "x";\n\nמחלקים איבר $a_2$ באיבר\n\n$$\n\\text{לא נספר}\n$$\n<Mistake title="לא">\nטעות\n</Mistake>')).toBe(4);
  });
  it('sees a level that goes down', () => {
    expect(risesInLevel([1, 2, 2, 3])).toBe(true);
    expect(risesInLevel([1, 2, 3, 1])).toBe(false);
    expect(risesInLevel([])).toBe(true);
  });
});
