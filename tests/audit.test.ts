import { describe, expect, it } from 'vitest';
import { countWords } from '../scripts/audit/text.mjs';
describe('audit helpers', () => {
  it('counts only the Hebrew prose', () => {
    expect(countWords('---\ntitle: כותרת ארוכה\n---\nimport X from "x";\n\nמחלקים איבר $a_2$ באיבר\n\n$$\n\\text{לא נספר}\n$$\n<Mistake title="לא">\nטעות\n</Mistake>')).toBe(4);
  });
});
