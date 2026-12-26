/** Hebrew words a student reads in a unit: no frontmatter, imports, formulas or tags. */
export const countWords = (src) =>
  (src.replace(/^---[\s\S]*?\n---/, '').replace(/^import .*$/gm, '').replace(/\$\$[\s\S]*?\$\$/g, ' ').replace(/\$[^$\n]*\$/g, ' ').replace(/<[^>]*>/g, ' ').match(/[א-ת][א-ת״׳"'־-]*/g) ?? []).length;
/** True when the levels never go down from one exercise to the next. */
export const risesInLevel = (levels) => levels.every((l, i) => i === 0 || l >= levels[i - 1]);
