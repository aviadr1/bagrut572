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
    kilo: ['ניחשתם בערך קילוגרם.', 'לשם מגיעים כבר אחרי פחות מ־$17$ שעות. בשעות שנשארו יש עוד יותר מ־$90$ הכפלות, והתוצאה גדולה פי אלפים מכדור הארץ.'],
    ton: ['ניחשתם כמה טונות.', 'טון יש אחרי $20$ שעות. נשאר עוד יותר מיום, ובכל שעה המשקל גדל פי $8$. בסוף הוא גדול פי אלפים מכדור הארץ.'],
    earth: ['ניחשתם יותר מכדור הארץ.', 'כך יוצא מהחישוב: $144$ הכפלות, פי $3700$ בערך מכדור הארץ. זה לא קורה, ולכן משהו בהנחות שגוי.'],
  },
});
