/** Numbers and replies of the idea page of g10-extremum/01-method. */
import { answer, type Said } from '../answer';

export const LEN = 10;
export const prod = (x: number) => x * (LEN - x);
/** The shorter part when a stick of 10 is cut into parts with this product, or null when there is no such cut. */
export const cut = (k: number): number | null => (k > 25 ? null : 5 - Math.sqrt(25 - k));
export const LEVELS = [9, 16, 21, 24, 25, 26] as const;
export type MergeGuess = 'apart' | 'two' | 'merge';
export const mergeReply = (g: MergeGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הגדילו את המכפלה.', go: 'הגדילו את המכפלה עד $26$.',
  options: {
    apart: ['ניחשתם שהם מתרחקים.', 'כשהם רחוקים מאוד יש חלק קצר מאוד, והמכפלה קטנה: $1\\cdot9=9$. ככל שהמכפלה גדלה הם מתקרבים, וב $25$ שניהם ב $5$.'],
    two: ['ניחשתם שתמיד יהיו שני מקומות.', 'עד $24$ באמת יש שניים, למשל $4$ ו $6$. ב $25$ נשאר מקום אחד, האמצע. ל $26$ אין אף מקום.'],
    merge: ['ניחשתם שהם מתקרבים ונפגשים.', 'זה קורה ב $25$, כשחותכים באמצע. מעל $25$ אין שום חיתוך, ולכן זו המכפלה הגדולה ביותר.'],
  },
});

/** The best cut when the first part may be at most m. */
export const best = (m: number) => Math.min(m, 5);
export const slope = (x: number) => LEN - 2 * x;
export const LIMITS = [2, 3, 5, 8] as const;
export type LimitGuess = 'five' | 'three' | 'mid';
export const limitReply = (g: LimitGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את הגבול.', go: 'הזיזו את הגבול: פעם עד $3$ ופעם מעבר ל $5$.',
  options: {
    five: ['ניחשתם $5$.', 'שם הנגזרת מתאפסת, אבל $5$ מחוץ לתחום כשהגבול הוא $3$. בתוך התחום המכפלה עולה כל הזמן, ולכן הטוב ביותר הוא הקצה: $3\\cdot7=21$.'],
    three: ['ניחשתם $3$.', 'עד $3$ המכפלה רק עולה, ולכן הטוב ביותר הוא הקצה, עם $21$. הנגזרת שם היא $4$ ולא $0$: היינו רוצים להמשיך, אבל אסור.'],
    mid: ['ניחשתם $1.5$.', 'האמצע הוא הטוב ביותר כשמותר לחתוך בכל המקל. כאן $1.5$ הוא רק אמצע התחום, והמכפלה שם $12.75$. בקצה, ב $3$, היא כבר $21$.'],
  },
});
