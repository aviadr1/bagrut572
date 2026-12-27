/** Numbers and replies of the page "הסולם שמחליק". A ladder of length 4 in the corner; t is its angle with the floor, in degrees. */
import { p, rad, type P } from '../../../lib/plot/math';
import type { Said } from '../Story';

export const LADDER = 4;
export const foot = (t: number): P => p(LADDER * Math.cos(rad(t)), 0); export const head = (t: number): P => p(0, LADDER * Math.sin(rad(t)));
/** The point at distance k from the lower end. */
export const step = (k: number, t: number): P => p((LADDER - k) * Math.cos(rad(t)), k * Math.sin(rad(t)));
/** The student has slid the ladder far enough to see the shape. */
export const slid = (lo: number, hi: number): boolean => hi - lo >= 50;
export type MidGuess = '' | 'in' | 'out' | 'line';
export function midReply(g: MidGuess, done: boolean): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז החליקו את הסולם.', done: false };
  const said = { in: 'ניחשתם קו ששוקע אל הפינה.', out: 'ניחשתם קו שמתרחק מהפינה.', line: 'ניחשתם קו ישר.' }[g];
  if (!done) return { text: `${said} החליקו את הסולם כמעט עד הרצפה.`, done: false };
  return { text: `${said} ${{ in: 'כך נראה הגבול שהסולמות עצמם לא עוברים. אבל האמצע נשאר כל הזמן במרחק $2$ מהפינה, ולכן הקו שלו מתעגל החוצה.', out: 'כך יצא. האמצע נשאר כל הזמן במרחק $2$ מהפינה, ולכן הוא מצייר קשת של מעגל סביבה.', line: 'על קו ישר המרחק מהפינה היה משתנה. כאן הוא נשאר $2$ כל הזמן, ולכן יוצאת קשת של מעגל.' }[g]}`, done: true };
}
export const STEPS = [1, 2, 3];
export type LowGuess = '' | 'circle' | 'flat' | 'tall';
export function lowReply(g: LowGuess, done: boolean): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז החליקו את הסולם.', done: false };
  const said = { circle: 'ניחשתם מעגל קטן יותר.', flat: 'ניחשתם קשת נמוכה ורחבה.', tall: 'ניחשתם קשת גבוהה וצרה.' }[g];
  if (!done) return { text: `${said} החליקו את הסולם מכמעט זקוף עד כמעט שוכב.`, done: false };
  return { text: `${said} ${{ circle: 'אבל המרחק מהפינה כבר לא קבוע: על הקיר הוא $1$, ועל הרצפה $3$. לכן זו קשת נמוכה ורחבה.', flat: 'כך יצא. כשהסולם זקוף הנקודה בגובה $1$, וכשהוא שוכב היא במרחק $3$ מהקיר.', tall: 'כך זה למי שעומד גבוה, במרחק $3$ מהקצה התחתון. מי שעומד נמוך מגיע רק לגובה $1$, אבל מתרחק עד $3$ מהקיר.' }[g]}`, done: true };
}

/** Angle APB for A(-3,0), B(3,0); null at A and at B, where there is no angle. */
export const R = 3;
export function viewAngle(q: P): number | null {
  const a = p(-R - q.x, -q.y), b = p(R - q.x, -q.y); const la = Math.hypot(a.x, a.y), lb = Math.hypot(b.x, b.y); if (la < 1e-6 || lb < 1e-6) return null;
  return (Math.acos(Math.min(1, Math.max(-1, (a.x * b.x + a.y * b.y) / (la * lb)))) * 180) / Math.PI;
}
export const ENOUGH = 4;
export type ViewGuess = '' | 'line' | 'full' | 'holes';
export function viewReply(g: ViewGuess, count: number, end: boolean): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז חפשו נקודות שבהן הזווית ישרה.', done: false };
  const said = { line: 'ניחשתם קו ישר.', full: 'ניחשתם מעגל שלם.', holes: 'ניחשתם מעגל שחסרות בו נקודות.' }[g];
  if (count < ENOUGH) return { text: `${said} מצאתם עד עכשיו: $${count}$. חפשו עד $${ENOUGH}$.`, done: false };
  if (!end) return { text: `${said} עכשיו הביאו את $P$ ממש אל $A$ או אל $B$. מה קורה לזווית?`, done: false };
  return { text: `${said} ${{ line: 'כשמתרחקים מהקטע הצידה צריך גם לרדת אליו, אחרת הזווית קטנה. לכן יצא מעגל. והוא חסר את $A$ ואת $B$, כי שם אין זווית.', full: 'כמעט. ב־$A$ וב־$B$ אחת משוקי הזווית נעלמת, ואין מה למדוד. לכן שתי הנקודות האלה לא שייכות.', holes: 'כך יצא. חסרות בדיוק $A$ ו־$B$: שם אחת משוקי הזווית נעלמת, ואין מה למדוד.' }[g]}`, done: true };
}
