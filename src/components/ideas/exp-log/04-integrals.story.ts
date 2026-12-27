/** Numbers and replies of the page "ארבעה ספרים מעבר לשולחן". */
import { answer, type Said } from '../answer';

export const harmonic = (n: number): number => { let s = 0; for (let k = n; k >= 1; k--) s += 1 / k; return s; };
/** How far the top book reaches past the table, in book lengths. */
export const overhang = (n: number): number => harmonic(n) / 2;
/** Right edge of every book, from the top one down. The table ends at 0. */
export const edges = (n: number): number[] => { const out: number[] = []; let x = overhang(n); for (let k = 1; k <= n; k++) { out.push(x); x -= 1 / (2 * k); } return out; };
export const STACKS = [1, 2, 3, 4, 10, 31, 227] as const;

export type StackGuess = 'one' | 'two' | 'any';
export const stackReply = (g: StackGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הוסיפו ספרים.', go: 'הוסיפו ספרים עד $227$.',
  options: {
    one: ['ניחשתם שלא נעבור ספר אחד.', 'כבר עם $4$ ספרים הגענו ל־$1.04$. עם $31$ עברנו $2$, ועם $227$ עברנו $3$. התוספות קטנות, אבל הן לא נגמרות.'],
    two: ['ניחשתם שנעצור לפני שני ספרים.', 'באמת נעשה קשה יותר: מ־$1$ ל־$2$ צריך $31$ ספרים. ובכל זאת עברנו את $2$, ועם $227$ גם את $3$.'],
    any: ['ניחשתם שאפשר להגיע לכל מרחק.', 'עם $31$ ספרים עברנו $2$, ועם $227$ עברנו $3$. אין מחסום, אבל המחיר עולה מהר: כל אורך נוסף דורש בערך פי $7.4$ ספרים.'],
  },
});

/** Area under 1/x from a to r*a. */
export const area = (r: number): number => Math.log(r);
export type AreaGuess = 'less' | 'same' | 'more';
export const areaReply = (g: AreaGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את הקצה השמאלי ל־$3$.', go: 'הזיזו את הקצה השמאלי ל־$3$ ובדקו.',
  options: {
    less: ['ניחשתם שהשטח קטן יותר.', 'הגרף באמת נמוך פי $3$. אבל הקטע גם רחב פי $3$, והשניים מתקזזים. השטח נשאר $0.693$.'],
    same: ['ניחשתם שהשטח שווה.', 'הקטע רחב פי $3$ והגרף נמוך פי $3$. השניים מתקזזים, והשטח נשאר $0.693$.'],
    more: ['ניחשתם שהשטח גדול יותר.', 'הקטע באמת רחב פי $3$. אבל הגרף שם נמוך פי $3$, והשניים מתקזזים. השטח נשאר $0.693$.'],
  },
});
