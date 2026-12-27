/** Numbers and replies of the page "למה כמעט נכון זה מספיק". */
import { answer, type Said } from '../answer';

export const CARDS = 10;
/** Exact chance of stopping on the highest of n cards after letting k go by. */
export const chance = (k: number, n = CARDS): number => { if (k === 0) return 1 / n; let s = 0; for (let i = k; i < n; i++) s += 1 / i; return (k / n) * s; };
/** One shuffled game. The seed makes the first picture the same on the server and in the browser. */
export function deal(seed: number, n = CARDS): number[] {
  let a = (seed * 2654435761) >>> 0; const rnd = () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const c = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [c[i], c[j]] = [c[j]!, c[i]!]; } return c;
}
/** Index of the card where the rule stops: the first that beats the k first ones, or the last card. */
export const stopAt = (cards: number[], k: number): number => { const best = Math.max(0, ...cards.slice(0, k)); const i = cards.findIndex((c, j) => j >= k && c > best); return i < 0 ? cards.length - 1 : i; };
export const won = (cards: number[], k: number): boolean => cards[stopAt(cards, k)] === cards.length;
export const SKIPS = [0, 1, 3, 5, 8] as const;

export type SkipGuess = 's0' | 's1' | 's3' | 's8';
export const skipReply = (g: SkipGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז שחקו עם דילוגים שונים.', go: 'נסו כל אחד מהדילוגים שבטבלה.',
  options: {
    s0: ['ניחשתם $0$.', 'בלי ללמוד, עוצרים תמיד על הקלף הראשון, והסיכוי שהוא הגדול הוא $10\\%$. דילוג על $3$ נותן כמעט $40\\%$.'],
    s1: ['ניחשתם $1$.', 'זה כבר טוב בהרבה מבלי ללמוד, $28\\%$. אבל קלף אחד מלמד מעט, ולעתים קרובות עוצרים מוקדם מדי. עם $3$ מגיעים לכמעט $40\\%$.'],
    s3: ['ניחשתם $3$.', 'זה הדילוג הטוב ביותר, $39.9\\%$. פחות מזה מלמד מעט מדי. יותר מזה, והקלף הגדול כבר עובר בזמן הלימוד.'],
    s8: ['ניחשתם $8$.', 'אחרי $8$ קלפים באמת יודעים מה נחשב גבוה. אבל לרוב הגדול כבר עבר, ונשארים עם $19\\%$. עם $3$ מגיעים לכמעט $40\\%$.'],
  },
});

/** Many cards: chance when the part x of them is used for learning. */
export const many = (x: number): number => (x > 0 ? -x * Math.log(x) : 0);
/** Part of the best result that is lost when x misses 1/e by d (0.2 = 20% too much). */
export const loss = (d: number): number => 1 - (1 + d) * (1 - Math.log(1 + d));
export const MISSES = [10, 20, 40] as const;
export type FlatGuess = 'same' | 'ten' | 'two';
export const flatReply = (g: FlatGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את הסטייה ל־$20\\%$.', go: 'הזיזו את הסטייה ל־$20\\%$ ובדקו.',
  options: {
    same: ['ניחשתם $20\\%$.', 'כך היה אילו הגרף היה משופע. אבל ליד השיא הוא כמעט שטוח, ולכן מפסידים רק $1.9\\%$.'],
    ten: ['ניחשתם $10\\%$.', 'ההפסד באמת קטן מהסטייה, ועוד הרבה יותר ממה שניחשתם: $1.9\\%$ בלבד. ליד השיא הגרף כמעט שטוח.'],
    two: ['ניחשתם $2\\%$.', 'יצא $1.9\\%$. ליד השיא השיפוע כמעט אפס, ולכן סטייה קטנה כמעט לא מורידה גובה.'],
  },
});
