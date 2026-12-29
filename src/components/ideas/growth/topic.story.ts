/** One bacterium that divides every 20 minutes with nothing to stop it. */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

const ONE = 1e-12; export const EARTH = 5.97e27; export const PERSON = 7e4;
export const grams = (hours: number): number => ONE * 2 ** (3 * hours);
export const log10g = (hours: number): number => Math.log10(grams(hours));
/** Weight in words. */
export function weight(hours: number): string {
  const g = grams(hours); if (g >= EARTH) return `פי $${fmt(g / EARTH, 0)}$ מכדור הארץ`;
  if (g < 1e-3) return 'פחות מאלפית הגרם'; if (g < 1) return `$${fmt(g, 3)}$ גרם`; if (g < 1000) return `$${fmt(g, 0)}$ גרם`; if (g < 1e6) return `$${fmt(g / 1000, 0)}$ ק״ג`; return `$${fmt(g / 1e6, 0)}$ טון`;
}
export const HOURS = [12, 14, 19, 24, 45, 48] as const;
export type GermGuess = 'kilo' | 'ton' | 'earth';
export const germReply = (g: GermGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז קדמו את השעות.', go: 'קדמו את השעות עד $48$.',
  options: {
    kilo: ['ניחשתם בערך קילוגרם.', 'לשם מגיעים כבר אחרי פחות מ $17$ שעות. בשעות שנשארו יש עוד יותר מ $90$ הכפלות, והתוצאה גדולה פי אלפים מכדור הארץ.'],
    ton: ['ניחשתם כמה טונות.', 'טון יש אחרי $20$ שעות. נשאר עוד יותר מיום, ובכל שעה המשקל גדל פי $8$. בסוף הוא גדול פי אלפים מכדור הארץ.'],
    earth: ['ניחשתם יותר מכדור הארץ.', 'כך יוצא מהחישוב: $144$ הכפלות, פי $3700$ בערך מכדור הארץ. זה לא קורה, ולכן משהו בהנחות שגוי.'],
  },
});

/** Thousands of bacteria after t hours: 10 at the start, doubling every hour at first, and slowing down near the number the food can feed. */
export const count = (food: number, t: number): number => (food === Infinity ? 10 * 2 ** t : food / (1 + (food / 10 - 1) * 2 ** -t));
export const DISHES = [{ id: 'low', food: 1000, name: 'מעט מזון' }, { id: 'more', food: 4000, name: 'יותר מזון' }, { id: 'free', food: Infinity, name: 'בלי גבול' }] as const;
export const DISH_HOURS = [3, 5, 7, 10] as const;
export type DishGuess = 'same' | 'two' | 'ten';
export const dishReply = (g: DishGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז קדמו את הזמן עד $10$ שעות.', go: 'קדמו את הזמן עד $10$ שעות.',
  options: {
    same: ['ניחשתם שיישאר כמעט אותו מספר.', 'כך זה נראה בשלוש השעות הראשונות. אבל בצלוחית הראשונה המזון נגמר ליד $1000$, ובלי גבול ממשיכים להכפיל: $912$ מול $10240$.'],
    two: ['ניחשתם בערך פי $2$.', 'פער כזה יש כבר אחרי $7$ שעות: $564$ מול $1280$. משם הצלוחית הראשונה כמעט נעצרת, והפער מגיע לפי $11$.'],
    ten: ['ניחשתם פי $10$ ויותר.', 'כך יצא: $912$ מול $10240$, פי $11$. לפני כן, בשעה $3$, ההבדל היה רק $5$ אלף, ומי שמדד אז לא יכול היה לדעת איזו צלוחית לפניו.'],
  },
});
