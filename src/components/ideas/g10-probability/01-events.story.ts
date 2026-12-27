/** Sums of three dice, counted by orders, and at least one six in several throws. */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

const D = [1, 2, 3, 4, 5, 6];
/** By how many of the three numbers are different. */
const ORDERS: Record<number, number> = { 1: 1, 2: 3, 3: 6 };
/** The ways to write a sum with three dice, small number first, and in how many orders each can fall. */
export const triples = (sum: number): { of: number[]; orders: number }[] => D.flatMap((a) => D.filter((b) => b >= a).flatMap((b) => D.filter((c) => c >= b && a + b + c === sum).map((c) => ({ of: [a, b, c], orders: ORDERS[new Set([a, b, c]).size]! }))));
export const NINE = triples(9), TEN = triples(10);
export const upTo = (t: typeof NINE, k: number): number => t.slice(0, k).reduce((s, x) => s + x.orders, 0);
export type DiceGuess = 'same' | 'nine' | 'ten';
export const diceReply = (g: DiceGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז ספרו את הסדרים של כל צירוף.', go: 'הזיזו עד שכל $6$ הצירופים נספרו.',
  options: {
    same: ['ניחשתם שהם יוצאים באותה תדירות.', 'יש באמת $6$ צירופים לכל סכום, אבל הצירופים אינם שווים. $1,2,6$ נופל ב־$6$ סדרים, ו־$3,3,3$ רק באחד. יוצא $25$ מול $27$.'],
    nine: ['ניחשתם סכום $9$.', 'הוא מפסיד בקצת, $25$ מול $27$. אצלו נמצא הצירוף $3,3,3$, שיש לו סדר אחד בלבד.'],
    ten: ['ניחשתם סכום $10$.', 'כך יוצא: $27$ מול $25$ מתוך $216$. ההפרש קטן כל כך, שצריך לשחק הרבה כדי להרגיש אותו.'],
  },
});

export const MAX = 7;
export const none = (n: number): number => (5 / 6) ** n;
export const some = (n: number): string => fmt(100 * (1 - none(n)), 1);
export const added = (n: number): string => fmt((100 * n) / 6, 1);
export type SixGuess = 'sum' | 'half' | 'sixth';
export const sixReply = (g: SixGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הוסיפו הטלות.', go: 'הזיזו עד $4$ הטלות.',
  options: {
    sum: ['ניחשתם $67\\%$, כלומר ארבע פעמים שישית.', `חיבור סופר פעמיים סדרות שיש בהן שתי שש. יוצא $${some(4)}\\%$. המשיכו עד $7$ הטלות: החיבור נותן $${added(7)}\\%$, וזה בלתי אפשרי.`],
    half: ['ניחשתם בערך חצי.', `קרוב מאוד: $${some(4)}\\%$. בארבע הטלות עוברים את החצי בפעם הראשונה.`],
    sixth: ['ניחשתם $17\\%$.', `זה הסיכוי בהטלה אחת. כל הטלה נוספת נותנת עוד הזדמנות, ובארבע הטלות יוצא $${some(4)}\\%$.`],
  },
});
