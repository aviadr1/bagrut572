/** Numbers and replies of the topic opener "צורות שאפשר לחשב". */
import { fmt, p, rad, type P } from '../../../lib/plot/math';
import type { Said } from '../Story';

/** Half the opening angle of the torch, in degrees. The torch is 1 away from the wall. */
export const HALF = 25;
/** Eccentricity of the spot when the torch is tilted by t degrees from facing the wall. */
export const spotE = (t: number): number => Math.sin(rad(t)) / Math.cos(rad(HALF));
export type Kind = 'circle' | 'ellipse' | 'parabola' | 'hyperbola';
export const kindOf = (e: number): Kind => (e < 1e-9 ? 'circle' : e < 1 - 1e-9 ? 'ellipse' : e < 1 + 1e-9 ? 'parabola' : 'hyperbola');
export const NAMES: Record<Kind, string> = { circle: 'מעגל', ellipse: 'אליפסה', parabola: 'פרבולה', hyperbola: 'ענף של היפרבולה' };
/** Where the ray at angle f around the axis meets the wall (x sideways, y up), or null when it never does. */
export function hit(t: number, f: number): P | null {
  const a = rad(HALF), s = rad(t); const up = Math.sin(a) * Math.cos(f); const side = Math.sin(a) * Math.sin(f); const ahead = Math.cos(a) * Math.cos(s) - up * Math.sin(s); const y = Math.cos(a) * Math.sin(s) + up * Math.cos(s);
  return ahead < 1e-6 ? null : p(side / ahead, y / ahead);
}
export type SpotGuess = '' | 'two' | 'three' | 'four';
export function spotReply(g: SpotGuess, seen: Kind[]): Said {
  const found = seen.map((k) => NAMES[k]).join(', ');
  if (!g) return { text: 'בחרו ניחוש, ואז הטו את הפנס לאט.', done: false };
  const said = { two: 'ניחשתם שתי צורות.', three: 'ניחשתם שלוש צורות.', four: 'ניחשתם ארבע צורות.' }[g];
  if (seen.length < 4) return { text: `${said} מצאתם עד עכשיו: ${found}. ${seen.includes('hyperbola') ? 'דילגתם על צורה אחת. חפשו אותה סביב $65^\\circ$.' : 'המשיכו להטות.'}`, done: false };
  return { text: `${said} ${{ two: 'הכתם הסגור והכתם הפתוח באמת נראים שונים. אבל המעגל מופיע רק ב $0^\\circ$, ובדיוק ב $65^\\circ$, בין הסגור לפתוח, יש עוד צורה. יחד ארבע.', three: 'קל לפספס אחת, כי היא מופיעה רק ב $65^\\circ$ בדיוק: הפרבולה, שבין האליפסה להיפרבולה. יחד ארבע.', four: 'כך יצא: מעגל ב $0^\\circ$, אליפסה, פרבולה ב $65^\\circ$ בדיוק, ואחריה היפרבולה.' }[g]}`, done: true };
}

/** Launch at distance 1 from the sun, sideways, with v times the speed of a circular orbit. */
export const orbitE = (v: number): number => v * v - 1;
/** Farthest distance, or null when the path never returns. */
export const farthest = (v: number): number | null => (v * v >= 2 - 1e-9 ? null : (v * v) / (2 - v * v));
export const orbitR = (v: number, f: number): number => (v * v) / (1 + orbitE(v) * Math.cos(f));
export const SPEEDS = [1, 1.2, 1.3, 1.4, 1.5];
export const farText = (v: number): string => { const r = farthest(v); return r === null ? 'לא חוזר' : `$${fmt(r)}$`; };
export type SpeedGuess = '' | 'half' | 'double' | 'ten';
export function speedReply(g: SpeedGuess, seen: number[]): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז הגבירו את המהירות.', done: false };
  const said = { half: 'ניחשתם פחות מפי $1.5$.', double: 'ניחשתם פי $2$.', ten: 'ניחשתם פי $10$.' }[g];
  if (seen.length < SPEEDS.length) return { text: `${said} עברו על כל המהירויות, ושימו לב למרחק הגדול ביותר.`, done: false };
  return { text: `${said} ${{ half: 'כך יצא: ב $1.4$ הוא עוד חוזר, ממרחק $49$. ב $1.5$ כבר לא. הגבול הוא $\\sqrt2\\approx1.41$.', double: 'מספיק פחות. ב $1.4$ הוא מגיע עד $49$ וחוזר, וב $1.5$ כבר לא חוזר. הגבול הוא $\\sqrt2\\approx1.41$.', ten: 'מספיק הרבה פחות. המרחק קופץ מ $5.45$ ל $49$ בין $1.3$ ל $1.4$, וב $1.5$ אין חזרה. הגבול הוא $\\sqrt2\\approx1.41$.' }[g]}`, done: true };
}
