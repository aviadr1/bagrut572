/** A fair coin thrown ten thousand times: the share of heads settles, the distance from a half does not shrink. */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

export const STOPS = [10, 100, 1000, 10000] as const;
export const RUNS = 8;
export const big = (n: number): string => String(n).replace(/\B(?=(\d{3})+$)/g, '{,}');
/** Places on the way where the line is drawn, close together at the start. */
export const MARKS: number[] = [...new Set(Array.from({ length: 121 }, (_, i) => Math.round(10 ** (i / 30))))];
const made = new Map<number, Map<number, number>>();
/** Number of heads after each mark. The runs are numbered and not chosen: run 1, run 2, and so on. */
export function heads(run: number): Map<number, number> {
  const old = made.get(run); if (old) return old;
  let s = 104729 * (run + 1), h = 0; const out = new Map<number, number>(), want = new Set([...MARKS, ...STOPS]);
  for (let i = 1; i <= 10000; i++) { s = (s * 48271) % 2147483647; if (s / 2147483647 < 0.5) h++; if (want.has(i)) out.set(i, h); }
  made.set(run, out); return out;
}
export const at = (run: number, n: number): { h: number; share: number; gap: number } => { const h = heads(run).get(n)!; return { h, share: (100 * h) / n, gap: Math.abs(h - n / 2) }; };
export type CoinGuess = 'zero' | 'few' | 'tens';
export const coinReply = (g: CoinGuess | '', reached: boolean, run: number): Said => {
  const e = at(run, 10000), seen = `בסדרה הזאת יצאו $${big(e.h)}$ פעמים עץ, במרחק $${e.gap}$ מהחצי`;
  return answer(g, reached, {
    ask: 'בחרו ניחוש, ואז הטילו עד $10{,}000$.', go: 'הזיזו עד $10{,}000$ הטלות.',
    options: {
      zero: ['ניחשתם שהמספרים יתאזנו בדיוק.', `${seen}. מה שהתייצב הוא האחוז: $${fmt(e.share, 2)}\\%$. לחצו על ״סדרה אחרת״ וראו שהמרחק משתנה והאחוז כמעט לא.`],
      few: ['ניחשתם מרחק של הטלות בודדות.', `${seen}. ברוב הסדרות המרחק הוא עשרות, וזה מעט מאוד מתוך $10{,}000$: האחוז הוא $${fmt(e.share, 2)}\\%$.`],
      tens: ['ניחשתם מרחק של עשרות הטלות.', `זה הגודל הרגיל. ${seen}. ובכל זאת האחוז הוא $${fmt(e.share, 2)}\\%$, כי עשרות הן מעט מאוד מתוך $10{,}000$.`],
    },
  });
};
