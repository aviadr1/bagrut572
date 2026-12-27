/** Numbers and replies of the page "אטום בן אלף אינו זקן". */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

/** Dice that are left after each round when every 6 is taken out. Seeded, so that the page is the same on the server. */
export function rounds(seed: number, n: number, max = 14): number[] {
  let a = (seed * 2654435761) >>> 0; const rnd = () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const out = [n]; let left = n; for (let r = 0; r < max; r++) { let keep = 0; for (let i = 0; i < left; i++) if (rnd() >= 1 / 6) keep++; left = keep; out.push(left); } return out;
}
/** First round with at most this part of the dice, or null. */
export const reachedAt = (left: number[], part: number): number | null => { const i = left.findIndex((v) => v <= left[0]! * part); return i < 0 ? null : i; };
export const HALF_ROUNDS = Math.log(2) / Math.log(6 / 5);
export type DiceGuess = 'less' | 'same' | 'more';
export function diceReply(g: DiceGuess | '', left: number[], upTo: number): Said {
  const a = reachedAt(left, 0.5); const b = reachedAt(left, 0.25); const done = a !== null && b !== null && upTo >= b; const got = done ? `כאן הירידה לחצי לקחה $${a}$ סיבובים, והירידה מחצי לרבע לקחה $${b - a}$.` : '';
  return answer(g, done, {
    ask: 'בחרו ניחוש, ואז הטילו שוב ושוב.', go: 'המשיכו להטיל עד שיישאר רבע.',
    options: {
      less: ['ניחשתם שהחצי השני ייקח פחות.', `${got} יש פחות קוביות להוציא, אבל גם פחות קוביות שמוציאות $6$. בממוצע שני הזמנים שווים.`],
      same: ['ניחשתם שייקח אותו זמן.', `${got} בממוצע הזמנים שווים, כי קבוצה קטנה של קוביות מתנהגת בדיוק כמו קבוצה חדשה.`],
      more: ['ניחשתם שהחצי השני ייקח יותר.', `${got} בכל סיבוב יוצאות פחות קוביות, וזה נכון. אבל גם צריך להוציא פחות. בממוצע שני הזמנים שווים.`],
    },
  });
}

export const HALF_LIFE = 5730;
export const carbon = (years: number): number => 0.5 ** (years / HALF_LIFE);
export const AGES = [5730, 11460, 17190, 57300] as const;
export type CarbonGuess = 'none' | 'quarter' | 'half';
export const carbonReply = (g: CarbonGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז קדמו את השנים ל־$11460$.', go: `קדמו את השנים ל־$${2 * HALF_LIFE}$ ובדקו.`,
  options: {
    none: ['ניחשתם שלא יישאר כלום.', 'כך היה אילו אותה כמות הייתה מתפרקת בכל תקופה. אבל אחרי התקופה הראשונה יש רק חצי מהאטומים, ולכן מתפרקים חצי ממה שהתפרק קודם. נשאר רבע.'],
    quarter: ['ניחשתם רבע.', 'בכל $5730$ שנה נשאר חצי ממה שהיה בתחילת התקופה. חצי של חצי הוא רבע.'],
    half: ['ניחשתם חצי.', 'חצי נשאר אחרי התקופה הראשונה. השעון ממשיך, ובתקופה השנייה מתפרק חצי ממה שנשאר. לכן רבע.'],
  },
});

/** Years to double at r percent a year. */
export const doubling = (r: number): number => Math.log(2) / Math.log1p(r / 100);
export const RATES = [1, 2, 7, 10, 20] as const;
export type DoubleGuess = 'y7' | 'y10' | 'y14';
export const doubleReply = (g: DoubleGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את הריבית ל־$7\\%$.', go: 'הזיזו את הריבית ל־$7\\%$ ובדקו.',
  options: {
    y7: ['ניחשתם $7$ שנים.', `זה מוקדם מדי: אחרי $7$ שנים יש פי $${fmt(1.07 ** 7)}$. ההכפלה מגיעה אחרי $${fmt(doubling(7), 1)}$ שנים.`],
    y10: ['ניחשתם $10$ שנים.', `יצא $${fmt(doubling(7), 1)}$. הכסף מגיע להכפלה לפני $14$ שנים, כי גם הריבית צוברת ריבית.`],
    y14: ['ניחשתם $14$ שנים.', `$14\\cdot7$ הוא בערך $100$, וזה היה נכון אילו הריבית חושבה רק על הסכום הראשון. אבל גם הריבית צוברת ריבית, ולכן מספיקות $${fmt(doubling(7), 1)}$ שנים.`],
  },
});
