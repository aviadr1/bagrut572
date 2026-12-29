/** Numbers and replies of the page "הלוגריתם הוא שעון". */
import { answer, type Said } from '../answer';

/** Growing at 100% continuously, the time to grow by a factor a. */
export const timeTo = (a: number): number => Math.log(a);
export const CLOCK_MAX = 1000;
export const CLOCK_ROWS = [6, 10, 100, 1000] as const;
export type ClockGuess = 'double' | 'ten' | 'half';
export const clockReply = (g: ClockGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הרכיבו $100$ מהכפלות.', go: 'הרכיבו $100$ מהכפלות. למשל פי $10$ ועוד פעם פי $10$.',
  options: {
    double: ['ניחשתם $4.61$.', 'לגדול פי $100$ זה לגדול פי $10$, ואז שוב פי $10$. כל חלק לוקח $2.30$, והזמנים מתחברים.'],
    ten: ['ניחשתם $23$.', '$100$ הוא באמת פי $10$ מ $10$. אבל בזמן הזה הכמות כבר גדולה, והיא עוברת מ $10$ ל $100$ באותן $2.30$ יחידות. יחד $4.61$.'],
    half: ['ניחשתם $3.45$.', 'גם החלק השני הוא הגדלה פי $10$, ולכן הוא לוקח בדיוק כמו הראשון. יחד $2.30+2.30$, בערך $4.61$.'],
  },
});

/** First digits of 2^0, 2^1, ... computed on whole numbers. */
export const DIGITS: number[] = (() => { const out: number[] = []; let v = 1n; for (let i = 0; i < 300; i++) { out.push(Number(String(v)[0])); v *= 2n; } return out; })();
export const ones = (n: number): number => DIGITS.slice(0, n).filter((d) => d === 1).length;
/** Place of 2^i inside its decade, 0 to 1. */
export const place = (i: number): number => (i * Math.log10(2)) % 1;
export type DigitGuess = 'ninth' | 'third' | 'half';
export const digitReply = (g: DigitGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הוסיפו חזקות.', go: 'הוסיפו חזקות עד $100$ לפחות.',
  options: {
    ninth: ['ניחשתם בערך $11$.', `זה היה נכון אילו לכל אחת מתשע הספרות היה אותו חלק. אבל הפס של $1$ רחב יותר, ולכן נופלות בו $${ones(100)}$ מתוך $100$.`],
    third: ['ניחשתם בערך $30$.', `יצא $${ones(100)}$ מתוך $100$. החלק הזה הוא הרוחב של הפס, ולכן הוא נשאר גם כשממשיכים.`],
    half: ['ניחשתם בערך $50$.', `הפס של $1$ הוא באמת הרחב ביותר, אבל לא עד כדי חצי. נפלו בו $${ones(100)}$ מתוך $100$.`],
  },
});

export type LogSlopeGuess = 'quarter' | 'same' | 'four';
export const logSlopeReply = (g: LogSlopeGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז גררו את הנקודה ל $x=4$.', go: 'גררו את הנקודה ל $x=4$ ובדקו.',
  options: {
    quarter: ['ניחשתם $\\frac14$.', 'כמות של $4$ גדלה פי $4$ מהר יותר, ולכן היחידה הבאה לוקחת לה רבע מהזמן.'],
    same: ['ניחשתם $1$.', 'זה השיפוע ב $x=1$. ב $4$ הכמות כבר גדלה מהר יותר, והיחידה הבאה לוקחת רק רבע מהזמן. השיפוע $\\frac14$.'],
    four: ['ניחשתם $4$.', 'זה הקצב של הכמות עצמה. כאן הציר האנכי הוא הזמן, ולכן מה שמהיר יותר נראה שטוח יותר. השיפוע $\\frac14$.'],
  },
});
