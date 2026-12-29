/** Numbers and replies of the idea page of g10-derivative/03-tangent. */
import { answer, type Said } from '../answer';

export const cube = (x: number) => x ** 3;
/** Tangent of x^3 at 1. */
export const guide = (x: number) => 3 * x - 2;
export const PEEKS = [1.5, 1.2, 1.1, 1.02] as const;
export type PeekGuess = 'two' | 'six' | 'eight';
export const peekReply = (g: PeekGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז התקרבו אל $x=1$.', go: 'התקרבו עד $x=1.02$.',
  options: {
    two: ['ניחשתם $1.02$.', 'הפער של $0.02$ נכפל בשיפוע, והשיפוע של $x^3$ ב $1$ הוא $3$. לכן עולים בערך $0.06$, והערך הוא $1.061$.'],
    six: ['ניחשתם $1.06$.', 'המשיק נותן $1+3\\cdot0.02=1.06$, והערך המדויק $1.061208$. הטעות היא בערך אלפית.'],
    eight: ['ניחשתם $1.08$.', 'זה מתאים לשיפוע $4$, של $x^4$. ב $x^3$ השיפוע ב $1$ הוא $3$, ולכן עולים בערך $0.06$.'],
  },
});

/** Where the tangent of x^2 at a meets the x axis. */
export const foot = (a: number) => a - (a * a) / (2 * a);
export const FEET = [1, 2, 3, 4] as const;
export type FootGuess = 'zero' | 'two' | 'three';
export const footReply = (g: FootGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את נקודת ההשקה.', go: 'הזיזו את הנקודה עד $a=4$, ועצרו גם במקום אחר.',
  options: {
    zero: ['ניחשתם $0$.', 'הפרבולה מגיעה לציר ב $0$, אבל בדרך היא מתיישרת. המשיק שומר על התלילות של $x=4$, ולכן הוא מגיע לציר מוקדם יותר, ב $2$.'],
    two: ['ניחשתם $2$.', 'המשיק יורד $8$ בכל צעד, ומגובה $16$ צריך שני צעדים. לכל נקודה אחרת יוצא אותו דבר: חצי הדרך לראשית.'],
    three: ['ניחשתם $3$.', 'זה היה דורש ירידה של $16$ בצעד אחד. השיפוע ב $4$ הוא $8$, ולכן צריך שני צעדים, והחיתוך ב $2$.'],
  },
});

/** Where the tangent of x^3 at a meets the graph again. */
export const again = (a: number) => -2 * a;
export const AGAIN = [0.5, 1, 1.5] as const;
export type AgainGuess = 'never' | 'one' | 'two';
export const againReply = (g: AgainGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את נקודת ההשקה.', go: 'עצרו ב $a=0.5$, ב $a=1$ וב $a=1.5$.',
  options: {
    never: ['ניחשתם שלא ייפגשו.', 'משמאל $x^3$ יורד מהר יותר מכל ישר, ולכן הוא חייב לחצות את המשיק. זה קורה ב $-2$, ובכל פעם ב $-2a$.'],
    one: ['ניחשתם $-1$.', 'ב $-1$ הגרף בגובה $-1$ והמשיק בגובה $-5$, ולכן הם עוד רחוקים. הם נפגשים ב $-2$, ובכל פעם ב $-2a$.'],
    two: ['ניחשתם $-2$.', 'ב $-2$ שניהם בגובה $-8$. זה לא מיוחד ל $1$: המפגש נמצא תמיד ב $-2a$, פי שניים רחוק ובצד השני.'],
  },
});
