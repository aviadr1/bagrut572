/** Numbers and replies of the page "כמה קרוב עוברים שני מטוסים". */
import type { Said } from '../Story';
import { project, p, type P, type V3 } from '../../../lib/plot/math';
import { answer } from './moment';

/** Unit: 100 m. One route runs along x at height 0, the other along y at height 3. */
export const UP = 3;
export const rod = (a: number, b: number): number => 100 * Math.hypot(a, b, UP);
export type GapGuess = 'zero' | 'three' | 'depends';
export const gapReply = (g: GapGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז הזיזו את $P$ ואת $Q$.', todo: 'קצרו את הקטע כמה שאפשר.',
  said: { zero: 'ניחשתם $0$.', three: 'ניחשתם $300$ מטר.', depends: 'ניחשתם שזה תלוי מאיפה מתחילים.' },
  end: { zero: 'בציור הנתיבים נחתכים, אבל אחד עובר מעל השני. הקטע הקצר ביותר הוא $300$ מטר, והוא אנכי.', three: 'קיצרתם את החלק האופקי עד $0$. החלק האנכי לא השתנה בשום מקום, ולכן מתחת ל־$300$ אי אפשר לרדת.', depends: 'אורך הקטע באמת תלוי בנקודות. אבל החלק האנכי שלו הוא $300$ בכל מקום, ולכן הקצר ביותר תמיד $300$.' },
});

/** Unit cube: the diagonal (0,0,0)-(1,1,1), the vertical edge at (1,0), and the segment perpendicular to both. */
export const DIAGONAL: [V3, V3] = [[0, 0, 0], [1, 1, 1]]; export const EDGE: [V3, V3] = [[1, 0, 0], [1, 0, 1]]; export const BETWEEN: [V3, V3] = [[1, 0, 0.5], [0.5, 0.5, 0.5]];
export const apparent = ([a, b]: [V3, V3], yaw: number, pitch: number): number => { const s = project(a, yaw, pitch, 1e9); const e = project(b, yaw, pitch, 1e9); return Math.hypot(s.x - e.x, s.y - e.y); };
export const PITCHES = [30, 60, 90] as const;
export type CubeGuess = 'one' | 'half' | 'root';
export const cubeReply = (g: CubeGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'נחשו קודם. הקטע הקצר ביותר יופיע אחרי הניחוש.', todo: 'הרימו את המבט עד $90^\\circ$, ישר מלמעלה.',
  said: { one: 'ניחשתם $1$.', half: 'ניחשתם $0.5$.', root: 'ניחשתם $0.71$.' },
  end: { one: 'זה אורך הצלע, כלומר המרחק בין שני מקצועות. האלכסון עובר באמצע הקובייה, קרוב יותר. מלמעלה רואים חצי אלכסון של ריבוע: $0.71$.', half: 'חצי מהצלע הוא המרחק ממרכז הקובייה לפאה. המקצוע נמצא בפינה, רחוק יותר. מלמעלה רואים חצי אלכסון של ריבוע: $0.71$.', root: 'מלמעלה רואים למה: המקצוע הוא נקודה בפינת הריבוע, והקטע הוא חצי אלכסון, $\\frac{\\sqrt2}2$.' },
});

/** Two aircraft at the same height, 15 km a minute. Time in steps of 10 seconds. */
export const planes = (step: number): { a: P; b: P; d: number } => { const t = step / 6; const a = p(-30 + 15 * t, 0); const b = p(0, -40 + 15 * t); return { a, b, d: Math.hypot(a.x - b.x, a.y - b.y) }; };
export const clock = (step: number): string => `${Math.floor(step / 6)}{:}${String((step % 6) * 10).padStart(2, '0')}`;
export const MOMENTS = [6, 12, 14, 16, 20] as const;
export type FlightGuess = 'a' | 'b' | 'between';
export const flightReply = (g: FlightGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז הריצו את הזמן.', todo: 'עברו על הזמנים מ־$2{:}00$ עד $2{:}40$ והשוו מרחקים.',
  said: { a: 'ניחשתם: כש־$A$ בצומת.', b: 'ניחשתם: כש־$B$ בצומת.', between: 'ניחשתם: בין שני הרגעים.' },
  end: { a: 'זה קורה ב־$2{:}00$, ואז $B$ עוד $10$ ק״מ לפני הצומת. $20$ שניות אחר כך הם קרובים יותר: $7.1$ ק״מ.', b: 'זה קורה ב־$2{:}40$, ואז $A$ כבר $10$ ק״מ אחרי הצומת. $20$ שניות קודם הם היו קרובים יותר: $7.1$ ק״מ.', between: 'ב־$2{:}20$ המרחק הוא $7.1$ ק״מ. כשאחד מהם בצומת עצמו, המרחק הוא $10$.' },
});
