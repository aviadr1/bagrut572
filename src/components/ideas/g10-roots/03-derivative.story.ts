/** Numbers and replies of the page "שורש של מאה ואחת בלי מחשבון". */
import { answer, type Said } from '../answer';

export const SIDES = [1, 2, 5, 10] as const;
/** The side after adding one unit of area: exactly, and by two strips that share the unit. */
export const grow = (s: number): number => Math.sqrt(s * s + 1) - s;
export const strip = (s: number): number => 1 / (2 * s);
export type GrowGuess = 'one' | 'tenth' | 'twentieth';
export const growReply = (g: GrowGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הגדילו את הריבוע.', go: 'הגדילו את הצלע עד $10$.',
  options: {
    one: ['ניחשתם $1$.', 'צלע $11$ היא כבר שטח $121$, כלומר תוספת של $21$. יחידה אחת מתחלקת לשני פסים ארוכים, ולכן הם דקים: עובי של $0.05$ בערך.'],
    tenth: ['ניחשתם $0.1$.', 'זה היה נכון אילו היחידה הייתה נמרחת על צלע אחת באורך $10$. יש שתיים, ולכן כל פס דק פי שניים: $0.05$.'],
    twentieth: ['ניחשתם $0.05$.', 'יחידה אחת מתחלקת לשני פסים באורך $10$, ולכן העובי הוא $\\frac1{20}$. הפינה הזעירה כמעט לא משנה.'],
  },
});

/** The slope of the root at x = 1/4^n. */
export const near = (n: number): number => 1 / 4 ** n;
export const slope = (n: number): number => 1 / (2 * Math.sqrt(near(n)));
export type EndGuess = 'zero' | 'settle' | 'free';
export const endReply = (g: EndGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז קרבו את הנקודה לקצה.', go: 'קרבו את הנקודה עוד, עד הצעד האחרון.',
  options: {
    zero: ['ניחשתם שהשיפוע מתאפס.', 'הגובה מתאפס, אבל השיפוע דווקא גדל: בכל צעד הוא מוכפל ב $2$.'],
    settle: ['ניחשתם שהשיפוע מתייצב.', 'בכל צעד הוא מוכפל ב $2$, ואין מספר שעוצר אותו. לכן בקצה עצמו אין שיפוע.'],
    free: ['ניחשתם שהשיפוע גדל בלי גבול.', 'בכל צעד $x$ קטן פי $4$, השורש קטן פי $2$, והשיפוע גדל פי $2$. אפשר להמשיך כך בלי סוף.'],
  },
});
