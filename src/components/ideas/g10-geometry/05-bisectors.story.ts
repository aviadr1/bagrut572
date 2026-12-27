/** Numbers and replies of the page "מי הכי קרוב". One unit is 100 metres. */
import { answer } from '../answer';
import { p, type P } from '../../../lib/plot/math';
import type { Said } from '../Story';

export const A = p(2, 2), B = p(10, 6);
export const gap = (q: P, a = A, b = B): number => Math.hypot(q.x - a.x, q.y - a.y) - Math.hypot(q.x - b.x, q.y - b.y);
/** Five streets, from south to north, and the place on each one that is equally far from both pumps. */
export const STREETS = [0, 2, 4, 6, 8] as const;
export const border = (y: number): number => 6 - (y - 4) / 2;
export type LineGuess = 'mid' | 'line' | 'curve';
export const LINES = ['mid', 'line', 'curve'] as const;
export const lineReply = (g: LineGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז חפשו את הגבול בכל רחוב.', go: 'מצאו את נקודת הגבול בשלושה רחובות לפחות.',
  options: {
    mid: ['ניחשתם שיש רק מקום אחד, באמצע הדרך.', 'בכל רחוב נמצאה נקודה כזאת, גם רחוק מהאמצע. כולן מסתדרות על ישר אחד.'],
    line: ['ניחשתם ישר.', 'כך יצא: הנקודות מכל הרחובות נמצאות על ישר אחד. הוא מאונך לקטע שבין המשאבות ועובר באמצעו.'],
    curve: ['ניחשתם קו עקום שמקיף אחת מהמשאבות.', 'הנקודות דווקא על ישר. שתי המשאבות שוות זו לזו, ולכן לגבול אין סיבה להתעקם לכיוון של אחת מהן.'],
  },
});

/** Three pumps: two fixed, the third moves north and south. */
export const L = p(1, 1), R = p(11, 1);
export const top = (h: number): P => p(6, h);
export const meetAt = (h: number): P => p(6, (h * h - 26) / (2 * h - 2));
export type MeetGuess = 'inside' | 'out' | 'none';
export const MEETS = ['inside', 'out', 'none'] as const;
export const meetReply = (g: MeetGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז קרבו את המשאבה הצפונית אל השתיים האחרות.', go: 'הורידו את המשאבה הצפונית עוד, עד שהמשולש שטוח.',
  options: {
    inside: ['ניחשתם שהנקודה תמיד בין המשאבות.', 'כשהמשולש נעשה שטוח, היא יצאה ממנו דרומה. היא נשארת בפנים רק כל עוד כל הזוויות חדות.'],
    out: ['ניחשתם שלפעמים היא יוצאת מהמשולש.', 'נכון. כשהזווית ליד המשאבה הצפונית נעשית קהה, הנקודה עוברת את הצלע הארוכה ויוצאת.'],
    none: ['ניחשתם שלפעמים אין נקודה כזאת.', 'היא קיימת בכל המצבים, אבל לפעמים היא רחוקה ומחוץ למשולש. היא נעלמת רק כששלוש המשאבות על ישר אחד.'],
  },
});
/** The part of the box that is closer to `me` than to every other pump. */
export function cell(me: P, others: P[], x: [number, number], y: [number, number]): P[] {
  let poly = [p(x[0], y[0]), p(x[1], y[0]), p(x[1], y[1]), p(x[0], y[1])];
  for (const o of others) {
    const next: P[] = [], f = (q: P) => (q.x - me.x) ** 2 + (q.y - me.y) ** 2 - (q.x - o.x) ** 2 - (q.y - o.y) ** 2;
    poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]!, fa = f(a), fb = f(b); if (fa <= 0) next.push(a); if (fa * fb < 0) { const t = fa / (fa - fb); next.push(p(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)); } });
    poly = next;
  }
  return poly;
}
