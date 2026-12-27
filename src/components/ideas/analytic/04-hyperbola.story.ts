/** Numbers and replies of the page "למצוא מישהו לפי הפרש". Microphones at (-50,0) and (50,0), sound at 340 m/s. */
import { fmt, p, type P } from '../../../lib/plot/math';
import type { Said } from '../Story';

export const C0 = 50; export const DIFF = 34;
export const A = p(-C0, 0); export const B = p(C0, 0);
export const toA = (q: P): number => Math.hypot(q.x + C0, q.y); export const toB = (q: P): number => Math.hypot(q.x - C0, q.y);
/** b for a given difference, or null when no such place exists. */
export const halfB = (diff: number): number | null => (diff > 2 * C0 ? null : Math.sqrt(C0 ** 2 - (diff / 2) ** 2));
/** The place at height y that is closer to B by `diff`. */
export const placeAt = (y: number, diff = DIFF): P => { const b = halfB(diff)!; return p(b < 1e-9 ? C0 : (diff / 2) * Math.sqrt(1 + (y / b) ** 2), y); };
export const ENOUGH = 4;
export type ClapGuess = '' | 'one' | 'two' | 'many';
export function clapReply(g: ClapGuess, count: number): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז חפשו מקומות שבהם ההפרש הוא $34$.', done: false };
  const said = { one: 'ניחשתם מקום אחד.', two: 'ניחשתם שני מקומות.', many: 'ניחשתם קו שלם.' }[g];
  if (count < ENOUGH) return { text: `${said} מצאתם עד עכשיו: $${count}$. חפשו עד $${ENOUGH}$, בגבהים שונים.`, done: false };
  return { text: `${said} ${{ one: 'כבר מצאתם כמה. כשמתרחקים מאחד המיקרופונים אפשר להתרחק גם מהשני, וההפרש נשמר.', two: 'זה היה מתאים אילו ידענו את שני המרחקים. ידוע רק ההפרש, ולכן בכל גובה יש מקום מתאים.', many: 'כך יצא: בכל גובה יש מקום מתאים, ויחד הם קו שמתעקל סביב $B$.' }[g]}`, done: true };
}

/** Far away on the branch, at distance r from the middle. */
export const farPlace = (r: number): P => { const a = DIFF / 2, b2 = C0 ** 2 - a ** 2; const x = (a / C0) * Math.sqrt(r * r + b2); return p(x, Math.sqrt(Math.max(0, r * r - x * x))); };
export const bearing = (r: number): number => { const q = farPlace(r); return (Math.atan2(q.y, q.x) * 180) / Math.PI; };
export const FAR = [50, 100, 500, 5000] as const;
export const LIMIT = (Math.acos(DIFF / (2 * C0)) * 180) / Math.PI;
export type FarGuess = '' | 'up' | 'stop' | 'back';
export function farReply(g: FarGuess, seen: number[]): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז הרחיקו את מוחא הכף.', done: false };
  const said = { up: 'ניחשתם שהזווית תתקרב ל־$90^\\circ$.', stop: 'ניחשתם שהזווית תיעצר לפני $90^\\circ$.', back: 'ניחשתם שהזווית תקטן בחזרה.' }[g];
  if (seen.length < FAR.length) return { text: `${said} המשיכו עד $5000$ מטר.`, done: false };
  const end = `$${fmt(LIMIT, 1)}^\\circ$`;
  return { text: `${said} ${{ up: `היא באמת גדלה, אבל פחות ופחות. ב־$500$ מטר היא כבר כמעט ${end}, והיא לא עוברת אותם.`, stop: `כך קרה: היא מתקרבת ל־${end} ולא עוברת אותם. מ־$500$ מטר ל־$5000$ היא כמעט לא זזה.`, back: `היא גדלה כל הזמן, רק פחות ופחות, ומתקרבת ל־${end}.` }[g]}`, done: true };
}

export const DIFFS = [0, 34, 80, 100, 120];
export const kindOf = (diff: number): string => (diff === 0 ? 'ישר' : diff < 2 * C0 ? 'ענף' : diff === 2 * C0 ? 'קרן על הציר' : 'אין מקום כזה');
export type MaxGuess = '' | 'narrow' | 'wide' | 'nothing';
export function maxReply(g: MaxGuess, seen: number[]): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז הגדילו את ההפרש.', done: false };
  const said = { narrow: 'ניחשתם ענף צר יותר.', wide: 'ניחשתם ענף רחב יותר.', nothing: 'ניחשתם שאין מקום כזה.' }[g];
  if (!seen.includes(120)) return { text: `${said} הגדילו את ההפרש עד $120$ ובדקו.`, done: false };
  return { text: `${said} ${{ narrow: 'עד $100$ הענף באמת נעשה צר יותר. ב־$100$ הוא נסגר לקרן אחת, ומעל $100$ לא נשאר כלום.', wide: 'קורה ההפך: ככל שההפרש גדל הענף נסגר. ב־$100$ הוא כבר קרן אחת, ומעל $100$ לא נשאר כלום.', nothing: 'כך יצא. מי שהולך מ־$A$ ל־$B$ בקו ישר עובר $100$ מטר, ולכן המרחק מ־$A$ גדול מהמרחק מ־$B$ ב־$100$ מטר לכל היותר.' }[g]}`, done: true };
}
