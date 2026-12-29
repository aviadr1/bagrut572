/** Numbers and replies of the page "כמה רחוק האופק". Kept apart from the drawings so that they can be tested. */
import { fmt, p, type P } from '../../../lib/plot/math';
import type { Said } from '../Story';

export const EARTH = 6371;
/** Kilometres to the horizon from `h` metres: the leg of a right triangle with hypotenuse R+h. */
export const horizon = (h: number): number => Math.sqrt(2 * EARTH * (h / 1000) + (h / 1000) ** 2);
/** Each of the first three is four times as high as the one before. `draw` is the height in the picture. */
export const PLACES = [
  { h: 1.7, name: 'על החוף', draw: 0.4 }, { h: 6.8, name: 'גג של בית', draw: 0.9 }, { h: 27.2, name: 'גג של בניין', draw: 1.6 }, { h: 100, name: 'מצוק גבוה', draw: 2.4 },
] as const;
export const km = (h: number): string => fmt(horizon(h), 1);
export type FarGuess = '' | 'near' | 'mid' | 'far';
export function farReply(g: FarGuess, seen: number[]): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז עלו למקומות גבוהים יותר.', done: false };
  const said = { near: 'ניחשתם $5$ ק״מ, וזה קרוב מאוד: על החוף יוצא $4.7$.', mid: 'ניחשתם $20$ ק״מ. על החוף יוצא רק $4.7$. כדי לראות כמעט $20$ צריך לעלות לגג של בניין.', far: 'ניחשתם $100$ ק״מ. על החוף יוצא רק $4.7$, ואפילו ממצוק של $100$ מטר לא מגיעים ל $36$.' }[g];
  if (seen.length < PLACES.length) return { text: `${said} עכשיו עלו למקומות האחרים, ושימו לב לעמודה האחרונה.`, done: false };
  return { text: `${said} העמודה האחרונה כמעט לא זזה: כשהגובה גדל פי $4$, המרחק גדל רק פי $2$.`, done: true };
}

/** Distance from the centre of a circle of radius 5 to a line through a point of the circle, `deg` between line and radius. */
export const RADIUS = 5;
export const lineDistance = (deg: number): number => RADIUS * Math.sin((deg * Math.PI) / 180);
export type TurnGuess = '' | 'one' | 'two' | 'none';
export function turnReply(g: TurnGuess, turned: boolean): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז סובבו את הישר.', done: false };
  const said = { one: 'ניחשתם שתישאר נקודה אחת.', two: 'ניחשתם שיהיו שתי נקודות.', none: 'ניחשתם שלא תישאר אף נקודה.' }[g];
  if (!turned) return { text: `${said} סובבו את הישר ב $20^\\circ$ לפחות ובדקו.`, done: false };
  return { text: `${said} ${{ one: 'זה נכון רק ב $90^\\circ$. בכל זווית אחרת הישר נכנס לעיגול ויוצא ממנו במקום שני.', two: 'כך קרה: מצד אחד של $T$ הישר נכנס לעיגול ויוצא במקום נוסף. רק ב $90^\\circ$ יש נקודה אחת.', none: 'אבל $T$ נשארת על הישר, כי סביבה סובבנו. ונוספה לה עוד נקודה, כי הישר נכנס לעיגול.' }[g]} ומרחק הישר מהמרכז ירד מתחת ל $5$.`, done: true };
}

/** Three stations and the distance each one reports. The quake was at (8,6). */
export const STATIONS = [{ name: 'A', at: p(0, 0), r: 10 }, { name: 'B', at: p(11, 2), r: 5 }, { name: 'C', at: p(5, 10), r: 5 }] as const;
export const QUAKE = p(8, 6); export const DECOY = p(9.6, -2.8);
export const fits = (q: P, n: number): boolean => STATIONS.slice(0, n).every((s) => Math.abs(Math.hypot(q.x - s.at.x, q.y - s.at.y) - s.r) < 0.02);
export type QuakeGuess = '' | 'one' | 'two' | 'many';
export function quakeReply(g: QuakeGuess, seen: number[]): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז הוסיפו תחנות.', done: false };
  const said = { one: 'ניחשתם מקום אחד.', two: 'ניחשתם שני מקומות.', many: 'ניחשתם אינסוף מקומות.' }[g];
  if (!seen.includes(2) || !seen.includes(3)) return { text: `${said} ${seen.includes(2) ? 'עכשיו הוסיפו גם את התחנה השלישית.' : 'הוסיפו את התחנה השנייה, ואחריה את השלישית.'}`, done: false };
  return { text: `${said} ${{ one: 'אחרי שתי תחנות נשארו עדיין שניים, כי שני מעגלים נחתכים בדרך כלל בשתי נקודות. למקום אחד הגענו רק עם השלישית.', two: 'כך יצא: שני המעגלים נחתכים בשתי נקודות. התחנה השלישית מתאימה רק לאחת מהן.', many: 'זה נכון לתחנה אחת, שמשאירה מעגל שלם. התחנה השנייה השאירה מהמעגל שתי נקודות, והשלישית בחרה אחת.' }[g]}`, done: true };
}
