/** Numbers and replies of the page "ארבעה ספרים מעבר לשולחן". */
import { answer, type Said } from '../answer';

export const harmonic = (n: number): number => { let s = 0; for (let k = n; k >= 1; k--) s += 1 / k; return s; };
/** How far the top book reaches past the table, in book lengths. */
export const overhang = (n: number): number => harmonic(n) / 2;
/** Right edge of every book, from the top one down. The table ends at 0. */
export const edges = (n: number): number[] => { const out: number[] = []; let x = overhang(n); for (let k = 1; k <= n; k++) { out.push(x); x -= 1 / (2 * k); } return out; };
export const STACKS = [1, 2, 3, 4, 10, 31, 227] as const;

export type StackGuess = 'one' | 'two' | 'any';
export const stackReply = (g: StackGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הוסיפו ספרים.', go: 'הוסיפו ספרים עד $227$.',
  options: {
    one: ['ניחשתם שלא נעבור ספר אחד.', 'כבר עם $4$ ספרים הגענו ל $1.04$. עם $31$ עברנו $2$, ועם $227$ עברנו $3$. התוספות קטנות, אבל הן לא נגמרות.'],
    two: ['ניחשתם שנעצור לפני שני ספרים.', 'באמת נעשה קשה יותר: מ $1$ ל $2$ צריך $31$ ספרים. ובכל זאת עברנו את $2$, ועם $227$ גם את $3$.'],
    any: ['ניחשתם שאפשר להגיע לכל מרחק.', 'עם $31$ ספרים עברנו $2$, ועם $227$ עברנו $3$. אין מחסום, אבל המחיר עולה מהר: כל אורך נוסף דורש בערך פי $7.4$ ספרים.'],
  },
});

/** Area under 1/x from a to r*a. */
export const area = (r: number): number => Math.log(r);
export type AreaGuess = 'less' | 'same' | 'more';
export const areaReply = (g: AreaGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את הקצה השמאלי ל $3$.', go: 'הזיזו את הקצה השמאלי ל $3$ ובדקו.',
  options: {
    less: ['ניחשתם שהשטח קטן יותר.', 'הגרף באמת נמוך פי $3$. אבל הקטע גם רחב פי $3$, והשניים מתקזזים. השטח נשאר $0.693$.'],
    same: ['ניחשתם שהשטח שווה.', 'הקטע רחב פי $3$ והגרף נמוך פי $3$. השניים מתקזזים, והשטח נשאר $0.693$.'],
    more: ['ניחשתם שהשטח גדול יותר.', 'הקטע באמת רחב פי $3$. אבל הגרף שם נמוך פי $3$, והשניים מתקזזים. השטח נשאר $0.693$.'],
  },
});

/** n rectangles of width 1 and heights 1, 1/2, ... 1/n cover the graph from 1 to n+1. What is left above it: */
export const rest = (n: number): number => harmonic(n) - area(n + 1);
export const BRICKS = [1, 3, 10, 100] as const;
export type BrickGuess = 'big' | 'mid' | 'small';
export const brickReply = (g: BrickGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הניחו $100$ מלבנים.', go: 'הניחו $100$ מלבנים. אחר כך החליקו את השאריות שמאלה.',
  options: {
    big: ['ניחשתם יותר מ $10$.', 'יש באמת $100$ שאריות, אבל הן מתכווצות מהר. יחד הן $0.572$. כשמחליקים אותן שמאלה, כולן נכנסות זו מעל זו לריבוע הראשון, ושטחו $1$.'],
    mid: ['ניחשתם בין $1$ ל $10$.', 'גם $1$ הוא יותר מדי. כשמחליקים את השאריות שמאלה, הן מסתדרות זו מעל זו בתוך ריבוע ששטחו $1$, בלי חפיפה. יחד הן $0.572$.'],
    small: ['ניחשתם פחות מ $1$.', 'כך יצא, $0.572$. מ $10$ מלבנים ל $100$ נוספו רק $0.04$. גם עם עוד מלבנים לא נגיע ל $1$, כי כל השאריות נכנסות לריבוע הראשון.'],
  },
});

/** Integrands that hide an inner derivative: k times `outer` has the derivative f. */
export const kTex = (k: number): string => (k === 0.5 ? '\\frac12' : k === -0.5 ? '-\\frac12' : String(k));
const num = (v: number, rest: string): string => (v === 0 ? '0' : `${v === 1 ? '' : v === -1 ? '-' : v}${rest}`);
export const INNER = [
  { id: 'exp', tex: 'xe^{x^2}', outer: 'e^{x^2}', k: 0.5, top: 4.2, f: (x: number) => x * Math.exp(x * x), F: (x: number) => Math.exp(x * x), d: (k: number) => num(2 * k, 'xe^{x^2}') },
  { id: 'log', tex: '\\frac{6x}{x^2+1}', outer: '\\ln(x^2+1)', k: 3, top: 4.4, f: (x: number) => (6 * x) / (x * x + 1), F: (x: number) => Math.log(x * x + 1), d: (k: number) => (k === 0 ? '0' : `\\frac{${num(2 * k, 'x')}}{x^2+1}`) },
  { id: 'bell', tex: 'xe^{-x^2}', outer: 'e^{-x^2}', k: -0.5, top: 1.3, f: (x: number) => x * Math.exp(-x * x), F: (x: number) => Math.exp(-x * x), d: (k: number) => num(-2 * k, 'xe^{-x^2}') },
] as const;
export type InnerGuess = 'half' | 'one' | 'two';
export const innerReply = (g: InnerGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז שנו את $k$ עד ששני הקווים מתלכדים.', go: 'שנו את $k$ עד שהמקווקו מתלכד עם הקו המלא.',
  options: {
    half: ['ניחשתם $\\frac12$.', 'כך יצא. כשגוזרים את $e^{x^2}$ יוצא $2xe^{x^2}$, פי $2$ ממה שרצינו. המקדם $\\frac12$ מבטל את ה $2$.'],
    one: ['ניחשתם $1$.', 'הצורה נכונה, אבל הנגזרת של $e^{x^2}$ היא $2xe^{x^2}$, פי $2$ ממה שרצינו. צריך חצי ממנה, ולכן $k=\\frac12$.'],
    two: ['ניחשתם $2$.', 'ה $2$ באמת קשור: הוא יוצא כשגוזרים את $x^2$. אבל הוא יוצא לבד. אם מוסיפים עוד $2$ מקבלים $4xe^{x^2}$. לכן מחלקים, ו $k=\\frac12$.'],
  },
});
