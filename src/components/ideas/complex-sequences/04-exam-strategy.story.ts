/** Numbers and replies of the page "שתי סדרות שלובשות מעיל אחד". */
import { mod, near, rad, type Polar } from '../../../lib/plot/math';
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

export const RADIUS = 10;
/** Shadows of three neighbouring corners of a hexagon turned by `phase`. */
export const shadows = (phase: number): [number, number, number] => [0, 60, 120].map((d) => RADIUS * Math.cos(rad(phase + d))) as [number, number, number];
export type HexGuess = 'always' | 'some' | 'never';
export const hexReply = talk<HexGuess>({
  start: 'בחרו ניחוש, ואז סובבו את המשושה.',
  said: { always: 'ניחשתם שהכלל יתקיים תמיד.', some: 'ניחשתם שהכלל יתקיים רק בחלק מהמצבים.', never: 'ניחשתם שהכלל יישבר.' },
  go: 'סובבו את המשושה, והשוו בין שני המספרים האחרונים.',
  why: {
    always: 'הוא מתקיים בכל זווית. החץ מ־$z_1$ ל־$z_2$ והחץ מהראשית ל־$z_3$ שווים באורך ובכיוון, ולכן גם הצללים שלהם שווים.',
    some: 'הצללים עצמם משתנים כל הזמן, אבל הכלל נשאר. החץ מ־$z_1$ ל־$z_2$ והחץ מהראשית ל־$z_3$ תמיד שווים, כי המשושה מסתובב כולו יחד.',
    never: 'כל צל לבדו באמת משתנה. אבל החץ מ־$z_1$ ל־$z_2$ והחץ מהראשית ל־$z_3$ מסתובבים יחד ונשארים שווים, ולכן גם הצללים.',
  },
});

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
