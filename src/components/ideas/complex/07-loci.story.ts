/** Numbers and replies of the page "משוואה שהיא צורה". */
import { abs, add, dist, mod, p, scale, sub, toP, type P } from '../../../lib/plot/math';
import { talk } from './talk';

/** The loud speaker is at 0, the quiet one at 3. */
export const QUIET = p(3, 0);
export const ratioAt = (z: P): number => abs(z) / dist(z, QUIET);
/** |z| = k|z-3|, k > 1. */
export const ringOf = (k: number): { c: number; r: number } => ({ c: (3 * k * k) / (k * k - 1), r: (3 * k) / (k * k - 1) });
/** Where the equal-loudness line crosses between the speakers. */
export const nearSide = (k: number): number => (3 * k) / (k + 1);
/** A point dropped close to the circle of k = 2 lands on it. */
export function settleOn(z: P): P { const { c, r } = ringOf(2); const d = sub(z, p(c, 0)); const m = abs(d); return m > 0 && Math.abs(m - r) < 0.13 ? add(p(c, 0), scale(d, r / m)) : z; }
export const onRing = (z: P): boolean => Math.abs(ratioAt(z) - 2) < 1e-6;
/** One mark for every 20 degrees of the circle. */
export const markOf = (z: P): number => Math.round(mod((Math.atan2(z.y, z.x - ringOf(2).c) * 180) / Math.PI, 360) / 20) % 18;
export const ENOUGH = 5;
export type LineGuess = 'quiet' | 'loud' | 'closed';
export const lineReply = (g: LineGuess | '', n: number, shown: boolean) => talk(g, shown || n >= ENOUGH, {
  start: 'בחרו ניחוש, ואז חפשו מקומות שבהם היחס הוא $2$.',
  said: { quiet: 'ניחשתם קו ישר ליד החלש.', loud: 'ניחשתם קו ישר ליד החזק.', closed: 'ניחשתם עקומה סגורה.' }, go: `מצאתם עד עכשיו $${n}$ מקומות. חפשו לפחות $${ENOUGH}$, גם מאחורי הרמקול החלש.`,
  end: {
    quiet: 'הקו באמת זז אל החלש, ועובר ב $2$. אבל גם מאחורי החלש, ב $6$, העוצמות שוות. הקו התעקם ונסגר למעגל.',
    loud: 'ליד החזק הוא נשמע חזק עוד יותר, ולכן צריך להתרחק ממנו. המקומות השווים מקיפים דווקא את החלש, במעגל.',
    closed: 'המקומות השווים הם מעגל סביב החלש. הוא חותך את הקו שבין הרמקולים ב $2$, וגם מאחורי החלש, ב $6$.',
  },
});

export const RATIOS = [3, 2, 1.5, 1.1, 1] as const;
export type GrowGuess = 'shrink' | 'same' | 'grow';
export const growReply = (g: GrowGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז הקטינו את היחס עד $1$.',
  said: { shrink: 'ניחשתם שהמעגל יקטן.', same: 'ניחשתם שהמעגל רק יזוז.', grow: 'ניחשתם שהמעגל יגדל.' }, go: 'הקטינו את היחס לאט עד $1$.',
  end: {
    shrink: 'הוא קטן כשהיחס גדל, כי אז החלש מנצח רק ממש לידו. כשמתקרבים ל $1$ קורה ההפך: ב $1.1$ הרדיוס כבר $15.71$, וב $1$ זה ישר.',
    same: 'הקצה השמאלי שלו באמת כמעט לא זז, מ $2$ ל $1.5$. אבל הרדיוס גדל בלי גבול: ב $1.1$ הוא $15.71$, וב $1$ זה כבר ישר.',
    grow: 'הרדיוס גדל בלי גבול: ב $1.1$ הוא $15.71$. ב $1$ שני הרמקולים שווים, והמעגל נפתח לישר, האנך האמצעי.',
  },
});

export const CENTRE = p(3, 4); export const RAD = 2;
export const ride = (deg: number): P => add(CENTRE, toP({ r: RAD, deg }));
export type NearGuess = 'radius' | 'three' | 'centre';
export const nearReply = (g: NearGuess | '', low: number) => talk(g, low < 3.0005, {
  start: 'בחרו ניחוש, ואז הזיזו את $z$ על המעגל.',
  said: { radius: 'ניחשתם $2$.', three: 'ניחשתם $3$.', centre: 'ניחשתם $5$.' }, go: `הקטן ביותר עד עכשיו הוא $${low.toFixed(2)}$. חפשו מקום קרוב עוד יותר לראשית.`,
  end: {
    radius: 'זה המרחק מהמרכז, ולא מהראשית. מהראשית למרכז יש $5$, ולכן הנקודה הקרובה במרחק $5-2=3$.',
    three: 'מהראשית למרכז יש $5$. עוצרים $2$ לפני המרכז, על שפת המעגל, ונשארים $3$.',
    centre: 'זה המרחק עד המרכז, אבל המרכז אינו על המעגל. פוגשים את השפה $2$ לפניו, במרחק $3$.',
  },
});
