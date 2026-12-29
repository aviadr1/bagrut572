/** Numbers and replies of the idea page of g10-derivative/01-rate-of-change. */
import { answer, type Said } from '../answer';

/** Metres fallen after t seconds, with 5 instead of 4.9. */
export const fallen = (t: number): number => 5 * t * t;
/** Average speed between 2 and 2+h. */
export const meanSpeed = (h: number): number => (fallen(2 + h) - fallen(2)) / h;
export const STEPS = [1, 0.5, 0.1, 0.01] as const;
export type FallGuess = 'ten' | 'twenty' | 'twentyfive';
export const fallReply = (g: FallGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז קצרו את המדידה.', go: 'קצרו את המדידה עד מאית השנייה.',
  options: {
    ten: ['ניחשתם $10$.', 'זה $20$ מטר חלקי $2$ שניות, הממוצע מתחילת הנפילה. אבל האבן התחילה לאט, ולכן בסוף היא מהירה מהממוצע. המדידות מתקרבות ל $20$.'],
    twenty: ['ניחשתם $20$.', 'לשם המדידות מתקרבות: $25$, $22.5$, $20.5$, $20.05$. כל קיצור של הזמן מוריד את העודף.'],
    twentyfive: ['ניחשתם $25$.', 'זו המהירות הממוצעת בשנייה הבאה. במשך השנייה הזאת האבן ממשיכה להאיץ, ולכן המספר גדול מדי. ככל שהמדידה קצרה הוא יורד אל $20$.'],
  },
});

export const SIDE = 10;
export const added = (h: number): number => 2 * SIDE * h + h * h;
export const GROW = [3, 1, 0.5, 0.1] as const;
export type SquareGuess = 'corner' | 'one' | 'two';
export const squareReply = (g: SquareGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הקטינו את התוספת.', go: 'הקטינו את התוספת עד $0.1$.',
  options: {
    corner: ['ניחשתם $0.01$.', 'זה רק $0.1^2$, הפינה הקטנה. השטח גדל גם בשתי רצועות באורך $10$, וכל אחת מהן מוסיפה $1$. יחד $2.01$.'],
    one: ['ניחשתם $1$.', 'זו רצועה אחת, $10\\cdot0.1$. אבל הריבוע גדל גם לרוחב וגם לגובה, ולכן יש שתיים כאלה, ועוד פינה. יחד $2.01$.'],
    two: ['ניחשתם בערך $2$.', 'שתי רצועות של $10\\cdot0.1$ ופינה של $0.01$: $2.01$. חלקי התוספת לצלע יוצא $20.1$, וזה כמעט פעמיים הצלע.'],
  },
});
