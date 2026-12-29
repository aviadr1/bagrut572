/** Numbers and replies of the page "העקומה שאוספת הכול לנקודה אחת". The parabola is y^2=4x: p=2, focus (1,0), edge x=-1. */
import { fmt, p, type P } from '../../../lib/plot/math';
import type { Said } from '../Story';

export const F = p(1, 0);
export const curve = (y: number): P => p((y * y) / 4, y);
/** The crease that brings (-1,d) of the edge to F, as x for a given y: the perpendicular bisector. */
export const creaseX = (d: number, y: number): number => (d * y) / 2 - (d * d) / 4;
export const ALL_FOLDS = Array.from({ length: 21 }, (_, i) => (i - 10) / 2);
export const ENOUGH = 12;
export type FoldGuess = '' | 'closed' | 'open' | 'lines';
export function foldReply(g: FoldGuess, count: number): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז קפלו שוב ושוב.', done: false };
  const said = { closed: 'ניחשתם קו סגור סביב $F$.', open: 'ניחשתם קו שנשאר פתוח.', lines: 'ניחשתם שני ישרים שנפגשים.' }[g];
  if (count < ENOUGH) return { text: `${said} בינתיים קמטים: $${count}$. המשיכו עד $${ENOUGH}$ לפחות, משני הצדדים.`, done: false };
  return { text: `${said} ${{ closed: 'סביב $F$ באמת נשאר אזור בלי קמטים, אבל הוא סגור רק מצד השפה. בצד השני אין קמט שיסגור אותו.', open: 'כך יצא. האזור שבלי קמטים סגור מצד השפה, ונפתח עוד ועוד בצד השני.', lines: 'כל קמט הוא באמת ישר. אבל כל אחד נוטה קצת אחרת מהקודם, ויחד הם מקיפים קו מעוגל שנשאר פתוח.' }[g]}`, done: true };
}

/** One crease, d=4. Its points are x=2y-4; at y=4 it touches the parabola. */
export const creaseAt = (y: number): { q: P; toF: number; toEdge: number } => { const q = p(creaseX(4, y), y); return { q, toF: Math.hypot(q.x - 1, y), toEdge: q.x + 1 }; };
export const CREASE_ROWS = [2, 3, 4, 5];
export type NearGuess = '' | 'focus' | 'edge' | 'same';
export function nearReply(g: NearGuess, seen: number[]): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז גררו את $Q$ לאורך הקמט.', done: false };
  const said = { focus: 'ניחשתם שהיא קרובה יותר ל $F$.', edge: 'ניחשתם שהיא קרובה יותר לשפה.', same: 'ניחשתם שהמרחקים שווים.' }[g];
  if (seen.length < CREASE_ROWS.length) return { text: `${said} עברו על כל הגבהים שבטבלה.`, done: false };
  return { text: `${said} ${{ focus: 'זה לא קורה באף מקום על הקמט. השפה קרובה יותר, ורק בגובה $4$ יש שוויון: $5$ ו $5$.', edge: 'זה נכון כמעט בכל הקמט. בגובה $4$ בלבד המרחקים שווים: $5$ ו $5$.', same: 'זה קורה רק בגובה $4$, שם שניהם $5$. בכל מקום אחר השפה קרובה יותר, גם אם בהפרש קטן כמו $7$ מול $7.07$.' }[g]}`, done: true };
}

/** Rays start together at x=6 and move left. Before the dish, and then to F. */
export const START = 6;
export const RAYS = [1, 2, 4];
export const before = (y: number): number => START - curve(y).x;
export const after = (y: number): number => Math.hypot(curve(y).x - 1, y);
export const TOTAL = 7;
/** Where the ray at height y is after a way of length t. */
export function rayAt(y: number, t: number): P[] {
  const M = curve(y); const a = before(y); const s = p(START, y); if (t <= a) return [s, p(START - t, y)];
  const k = Math.min(1, (t - a) / after(y)); return [s, M, p(M.x + (1 - M.x) * k, y * (1 - k))];
}
export type RayGuess = '' | 'inner' | 'outer' | 'both';
export function rayReply(g: RayGuess, arrived: boolean): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז שלחו את הקרניים.', done: false };
  const said = { inner: 'ניחשתם שהקרובה לציר תגיע ראשונה.', outer: 'ניחשתם שהרחוקה מהציר תגיע ראשונה.', both: 'ניחשתם שיגיעו יחד.' }[g];
  if (!arrived) return { text: `${said} קדמו את הקרניים עד שהן מגיעות ל $F$.`, done: false };
  return { text: `${said} ${{ inner: 'היא באמת קרובה יותר ל $F$ אחרי ההחזרה, אבל היא פוגעת בצלחת מאוחר יותר. הסכום יוצא אותו דבר, $7$.', outer: 'היא באמת פוגעת בצלחת ראשונה, אבל משם הדרך שלה ל $F$ ארוכה יותר. הסכום יוצא אותו דבר, $7$.', both: `כך קרה. מה שהקרן הרחוקה חוסכת לפני הצלחת, $${fmt(before(1) - before(4))}$, היא משלמת אחריה.` }[g]}`, done: true };
}
