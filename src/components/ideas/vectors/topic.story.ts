/** Numbers and replies of the opener "מספרים שיש להם כיוון". */
import type { Said } from '../Story';
import { project, type V3 } from '../../../lib/plot/math';
import { answer } from './moment';

/** Distance from the start after 3 km, a turn of `deg` and 4 km more. */
export const away = (deg: number): number => Math.sqrt(Math.max(0, 25 + 24 * Math.cos((deg * Math.PI) / 180)));
export const TURNS = [0, 60, 90, 120, 180] as const;
export type WalkGuess = 'seven' | 'five' | 'range';
export const walkReply = (g: WalkGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז סובבו את החץ השני.', todo: 'סובבו את החץ השני מפנייה של $0^\\circ$ ועד $180^\\circ$, ועקבו אחרי המרחק.',
  said: { seven: 'ניחשתם $7$.', five: 'ניחשתם $5$.', range: 'ניחשתם שזה תלוי בפנייה.' },
  end: { seven: 'זה מה שקורה כשממשיכים ישר. כל פנייה מקרבת להתחלה, ומי שמסתובב לאחור מסיים במרחק $1$.', five: 'זה מה שקורה בפנייה של $90^\\circ$, לפי פיתגורס. בפניות אחרות יוצא כל מספר בין $1$ ל־$7$.', range: 'ראיתם כמה: מ־$7$ כשממשיכים ישר ועד $1$ כשחוזרים לאחור, וכל מה שביניהם.' },
});

/** Two rods at right angles, one above the other. They never touch: the gap is 2. */
export const RODS: [V3, V3][] = [[[-2.4, 0, -1], [2.4, 0, -1]], [[0, -2.4, 1], [0, 2.4, 1]]];
/** Do the rods cross in the picture seen from this direction? */
export function crossOnPaper(yaw: number, pitch: number): boolean {
  const [a, b, c, d] = RODS.flat().map((v) => project(v, yaw, pitch, 1e9)); const u = { x: b!.x - a!.x, y: b!.y - a!.y }; const v = { x: d!.x - c!.x, y: d!.y - c!.y };
  const k = u.x * v.y - u.y * v.x; if (Math.abs(k) < 1e-9) return false; const w = { x: c!.x - a!.x, y: c!.y - a!.y };
  const t = (w.x * v.y - w.y * v.x) / k; const s = (w.x * u.y - w.y * u.x) / k; return t >= 0 && t <= 1 && s >= 0 && s <= 1;
}
export type RodGuess = 'yes' | 'no' | 'unknown';
export const rodReply = (g: RodGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז הנמיכו את המבט.', todo: 'הנמיכו את המבט עד שמסתכלים מהצד.',
  said: { yes: 'ניחשתם שהם נוגעים.', no: 'ניחשתם שהם לא נוגעים.', unknown: 'ניחשתם שאי אפשר לדעת.' },
  end: { yes: 'כך זה נראה מלמעלה. מהצד רואים שמוט אחד עובר הרבה מעל השני. הנקודה המשותפת הייתה רק על הנייר.', no: 'מהצד באמת רואים מרווח. אבל הציור הראשון לא הראה אותו, והיה מתאים גם למוטות שנוגעים.', unknown: 'מהציור הראשון באמת אי אפשר היה. צריך עוד מבט, או מספרים שאומרים באיזה גובה נמצא כל מוט.' },
});
