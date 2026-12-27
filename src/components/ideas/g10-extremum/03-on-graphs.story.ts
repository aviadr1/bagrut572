/** Numbers and replies of the idea page of g10-extremum/03-on-graphs. */
import { answer, type Said } from '../answer';

/** Two toy cars, in cm: one at a steady 12 cm/s, one that speeds up. */
export const steady = (t: number) => 12 * t;
export const racer = (t: number) => t ** 3;
export const racerSpeed = (t: number) => 3 * t * t;
export const gap = (t: number) => steady(t) - racer(t);
export const MEET = Math.sqrt(12);
export const TIMES = [0.8, 1.6, 2, 2.4, 3.2] as const;
export type CarGuess = 'half' | 'equal' | 'late';
export const carReply = (g: CarGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את הזמן.', go: 'הזיזו את הזמן עד $3.2$, ועקבו אחרי הפער ואחרי המהירויות.',
  options: {
    half: ['ניחשתם באמצע הזמן, בערך $1.7$.', 'הפער שם כמעט $15.5$ והוא עדיין גדל, כי הראשונה עוד מהירה יותר. הוא מפסיק לגדול רק כשהמהירויות משתוות, ב־$t=2$, ושם הוא $16$.'],
    equal: ['ניחשתם כשהמהירויות שוות.', 'זה קורה ב־$t=2$: שתיהן נוסעות $12$ ס״מ לשנייה, והפער $16$. לפני כן הראשונה בורחת, ואחרי כן השנייה מצמצמת.'],
    late: ['ניחשתם סמוך לפגישה.', 'שם המכונית השנייה באמת הכי מהירה, אבל המהירות העודפת שלה סוגרת את הפער. ב־$3.2$ נשארו ממנו רק $5.63$. הגדול ביותר, $16$, היה ב־$t=2$.'],
  },
});

/** The parabola x²+3 above the line 2x that is lifted by k. */
export const bowl = (x: number) => x * x + 3;
export const line = (x: number, k: number) => 2 * x + k;
export const room = (x: number, k: number) => bowl(x) - line(x, k);
export const POSTS = [0, 1, 2] as const;
export const LIFTS = [0, 0.5, 1, 1.5, 2] as const;
export type TouchGuess = 'low' | 'short' | 'both';
export const touchReply = (g: TouchGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הרימו את הישר.', go: 'הרימו את הישר עד שהוא נוגע.',
  options: {
    low: ['ניחשתם בתחתית הפרבולה.', 'זה היה נכון לישר אופקי. הישר הזה משופע, וב־$x=0$ עוד נשאר מרווח של $1$ כשהוא כבר נוגע ב־$x=1$.'],
    short: ['ניחשתם במקום של הקטע הקצר ביותר.', 'כל הקטעים מתקצרים באותה מידה, ולכן הקצר ביותר מגיע ראשון ל־$0$. זה קורה ב־$x=1$, אחרי הרמה של $2$.'],
    both: ['ניחשתם בשתי נקודות יחד.', 'שתי נקודות יש רק אחרי שהישר עולה עוד וחותך את הפרבולה. ברגע הנגיעה יש אחת, $x=1$, ומשני צדדיה נשאר מרווח של $1$.'],
  },
});
