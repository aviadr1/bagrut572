/** Numbers and replies of the page "שתי סדרות שלובשות מעיל אחד". */
import { mod, near, type Polar } from '../../../lib/plot/math';
import type { Said } from '../answer';
import { talk } from '../sequences/talk';

/** Each number is the last one minus the one before it. */
export const list = (a: number, b: number, n: number): number[] => { const o = [a, b]; while (o.length < n) o.push(o.at(-1)! - o.at(-2)!); return o.slice(0, n); };
export const LONG = 12;
export type ListGuess = 'grow' | 'zero' | 'loop';
export const listReply = talk<ListGuess>({
  start: 'בחרו ניחוש, ואז המשיכו את הרשימה עד $12$ מספרים.',
  said: { grow: 'ניחשתם שהמספרים יגדלו.', zero: 'ניחשתם שהמספרים יתקרבו ל־$0$.', loop: 'ניחשתם שהמספרים יחזרו על עצמם.' },
  go: 'המשיכו עד $12$ מספרים, והשוו בין שתי השורות.',
  why: {
    grow: 'החיסור מונע את זה: אחרי שישה מספרים חזרנו לשניים הראשונים, ומשם הכול חוזר. החליפו את שני המספרים הראשונים, וזה יקרה שוב.',
    zero: 'הסכום של כל שישה הוא באמת $0$, אבל המספרים עצמם לא דועכים. אחרי שישה חזרנו לשניים הראשונים, וזה יקרה מכל התחלה.',
    loop: 'אחרי שישה מספרים חזרנו לשניים הראשונים. החליפו אותם בכל זוג אחר, ותמיד יעברו שישה.',
  },
});

/** Facts from exam questions about a sequence with a_1 = 1. Each starts true, at `start`. */
export type Part = 'size' | 'turn' | 'both';
export type FactId = 'far' | 'real' | 'value' | 'sum' | 'back' | 'corner';
export interface Fact { id: FactId; text: string; /** first column of the table */ short: string; part: Part; start: Polar; /** ends of the slider of r */ r: readonly [number, number]; terms: number; /** the term the fact is about */ point: number; view: number; ring?: number; /** what the two sliders showed */ saw: string }
export const FACTS: readonly Fact[] = [
  { id: 'far', text: 'המרחק של $a_3$ מהראשית הוא $4$', short: '$|a_3|=4$', part: 'size', start: { r: 2, deg: 40 }, r: [0.5, 2.6], terms: 3, point: 3, view: 7.6, ring: 4, saw: 'בסיבוב $a_3$ נשאר על המעגל המקווקו. הנתון נותן $r^2=4$, ועל $\\theta$ לא אומר דבר.' },
  { id: 'real', text: '$a_3$ הוא מספר ממשי שלילי', short: '$a_3$ שלילי', part: 'turn', start: { r: 1.5, deg: 90 }, r: [0.5, 2.2], terms: 3, point: 3, view: 5.6, saw: 'כשמשנים את $r$ הנקודה זזה לאורך הציר ונשארת שלילית. הנתון נותן $2\\theta=180^\\circ+360^\\circ k$, ועל $r$ לא אומר דבר.' },
  { id: 'value', text: '$a_3=-9$', short: '$a_3=-9$', part: 'both', start: { r: 3, deg: 90 }, r: [1.5, 3.4], terms: 3, point: 3, view: 13, saw: 'כל כפתור לבדו מזיז את $a_3$ מהמקום. מספר מרוכב נתון הוא שני נתונים: $r^2=9$, וגם $2\\theta=180^\\circ+360^\\circ k$.' },
  { id: 'sum', text: 'הסכום האינסופי מתכנס', short: 'מתכנס', part: 'size', start: { r: 0.8, deg: 50 }, r: [0.6, 1.2], terms: 11, point: 11, view: 6.9, saw: 'בכל כיוון הספירלה נסגרת, כל עוד $r\\lt1$. מ־$r=1$ והלאה האיברים כבר לא מתקרבים ל־$0$.' },
  { id: 'back', text: '$a_7=a_1$', short: '$a_7=a_1$', part: 'both', start: { r: 1, deg: 60 }, r: [0.7, 1.2], terms: 7, point: 7, view: 3.5, saw: 'כדי לחזור לאותה נקודה צריך לחזור גם לכיוון וגם למרחק: $6\\theta=360^\\circ k$, וגם $r=1$.' },
  { id: 'corner', text: '$a_2$ נמצא ברביע הראשון', short: '$a_2$ ברביע הראשון', part: 'turn', start: { r: 1.3, deg: 40 }, r: [0.5, 2], terms: 2, point: 2, view: 2.5, saw: 'שינוי של $r$ מרחיק ומקרב את $a_2$ על אותה קרן, בתוך הרביע. הנתון אומר רק ש־$\\theta$ בין $0^\\circ$ ל־$90^\\circ$.' },
];
export function holds(id: FactId, { r, deg }: Polar): boolean {
  switch (id) {
    case 'far': return near(r * r, 4);
    case 'real': return mod(2 * deg, 360) === 180;
    case 'value': return near(r * r, 9) && mod(2 * deg, 360) === 180;
    case 'sum': return r < 1 - 1e-9;
    case 'back': return near(r, 1) && mod(6 * deg, 360) === 0;
    case 'corner': return deg > 0 && deg < 90;
  }
}
/** Which knobs were checked in this position: one that can break the fact has broken it, one that cannot was moved far. */
export function tried(f: Fact, q: Polar): ('r' | 'deg')[] {
  const out: ('r' | 'deg')[] = [];
  if (f.part === 'turn' ? Math.abs(q.r - f.start.r) > 0.35 : !holds(f.id, { r: q.r, deg: f.start.deg })) out.push('r');
  if (f.part === 'size' ? Math.abs(q.deg - f.start.deg) >= 60 : !holds(f.id, { r: f.start.r, deg: q.deg })) out.push('deg');
  return out;
}
const SAID: Record<Part, string> = { size: 'ניחשתם שהנתון מדבר רק על הגודל.', turn: 'ניחשתם שהנתון מדבר רק על הכיוון.', both: 'ניחשתם שהנתון מדבר על שניהם.' };
const KNOB = { size: 'הגודל', turn: 'הכיוון' };
export function sortReply(id: FactId, g: Part | '', done: boolean): Said {
  const f = FACTS.find((x) => x.id === id)!;
  if (!g) return { text: 'בחרו ניחוש, ואז שנו כל כפתור לבדו.', done: false };
  if (!done) return { text: `${SAID[g]} שנו את $r$ הרבה, החזירו את הנתון, ואז שנו את $\\theta$ הרבה.`, done: false };
  const mid = g === f.part ? 'כך יצא. ' : f.part === 'both' ? `${KNOB[g as 'size' | 'turn']} באמת שובר אותו, אבל גם הכפתור השני. ` : g === 'both' ? `רק ${KNOB[f.part]} שבר אותו. ` : `יצא הפוך: ${KNOB[f.part]} שבר אותו, ו${KNOB[g]} לא. `;
  return { text: `${SAID[g]} ${mid}${f.saw}`, done: true };
}

/** Ratios with q^3 = -8. */
export const ANSWERS = [{ deg: 60, tex: '1+\\sqrt3\\,i' }, { deg: 180, tex: '-2' }, { deg: 300, tex: '1-\\sqrt3\\,i' }] as const;
export const hit = (q: Polar): boolean => near(q.r, 2) && mod(3 * q.deg, 360) === 180;
export type CountGuess = '1' | '2' | '3';
export const countReply = talk<CountGuess>({
  start: 'בחרו ניחוש, ואז חפשו מנות שמביאות את $a_4$ למטרה.',
  said: { '1': 'ניחשתם מנה אחת.', '2': 'ניחשתם שתי מנות.', '3': 'ניחשתם שלוש מנות.' },
  go: 'קבעו קודם את המודול ל־$2$, ואז חפשו את כל הזוויות המתאימות.',
  why: {
    '1': 'במספרים ממשיים יש באמת רק אחת, $-2$. אבל שלושה סיבובים יכולים להגיע ל־$180^\\circ$ גם אחרי סיבוב שלם נוסף. יש שלוש מנות.',
    '2': 'קל לפספס אחת. הזוויות הן $60^\\circ$, $180^\\circ$ ו־$300^\\circ$, ובכל אחת $3\\theta$ מגיע ל־$180^\\circ$, עם או בלי סיבובים שלמים.',
    '3': 'המודול אחד, $2$, והזוויות שלוש: $60^\\circ$, $180^\\circ$ ו־$300^\\circ$. ההפרש ביניהן $120^\\circ$, כי שלושה כאלה הם סיבוב שלם.',
  },
});
