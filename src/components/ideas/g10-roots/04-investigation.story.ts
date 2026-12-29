/** Numbers and replies of the page "נקודות קיצון בקצות הגרף". */
import { answer, type Said } from '../answer';

/** Height of a trail: (√x − 2)² for 0 ≤ x ≤ 9. */
export const height = (x: number): number => (Math.sqrt(x) - 2) ** 2;
export const slope = (x: number): number => 1 - 2 / Math.sqrt(x);
export const MARKS = [0, 4, 9] as const;
export type TrailGuess = 'one' | 'two' | 'three';
export const trailReply = (g: TrailGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז צעדו לאורך השביל.', go: 'עברו גם בהתחלה, גם בעמק וגם בסוף.',
  options: {
    one: ['ניחשתם נקודה אחת.', 'זו נקודת העמק, והיא היחידה שבה השיפוע $0$. אבל גם ההתחלה, בגובה $4$, והסוף, בגובה $1$, גבוהים מכל מה שלידם.'],
    two: ['ניחשתם שתיים.', 'יש שלוש: ההתחלה בגובה $4$, העמק בגובה $0$ והסוף בגובה $1$. הסוף נמוך מההתחלה, אבל גבוה מכל מה שלידו.'],
    three: ['ניחשתם שלוש.', 'התחלה, עמק וסוף. השיפוע מתאפס רק בעמק. את שתי האחרות מוצאים כי בודקים גם את קצות השביל.'],
  },
});

/** The parabola x² − 8x + 12 and its root. */
export const under = (x: number): number => x * x - 8 * x + 12;
export type GhostGuess = 'min' | 'max' | 'none';
export const topReply = (g: GhostGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את $x$ אל $4$.', go: 'הזיזו את $x$ עד $4$.',
  options: {
    min: ['ניחשתם מינימום.', 'הפרבולה באמת מגיעה שם לנקודה הנמוכה שלה, בגובה $-4$. למספר שלילי אין שורש, ולכן אין שם נקודה.'],
    max: ['ניחשתם מקסימום.', 'מתחת לשורש יש שם $-4$, ולכן אין נקודה בכלל. הגרף נעצר ב $2$ ומתחיל מחדש ב $6$.'],
    none: ['ניחשתם שאין שם נקודה.', 'מתחת לשורש יש $-4$. המונה של הנגזרת מתאפס שם, אבל הנגזרת עצמה לא מוגדרת, כי אין שם גרף.'],
  },
});
