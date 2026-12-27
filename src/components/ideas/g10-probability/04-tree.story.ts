/** The three doors, played many times, and a draw of one winning ticket out of four. */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

export interface Game { car: number; pick: number; open: number }
export interface Played { seed: number; n: number; swap: number; last: Game | null }
export const START: Played = { seed: 20231, n: 0, swap: 0, last: null };
const next = (s: number): number => (s * 48271) % 2147483647, of = (s: number, k: number): number => Math.floor((s / 2147483647) * k);
/** The host knows where the car is and always opens a door with a goat, never the chosen one. */
export function play(p: Played, times: number): Played {
  let { seed, n, swap, last } = p;
  for (let i = 0; i < times; i++) {
    seed = next(seed); const car = of(seed, 3); seed = next(seed); const pick = of(seed, 3); seed = next(seed);
    const can = [0, 1, 2].filter((d) => d !== car && d !== pick); last = { car, pick, open: can[of(seed, can.length)]! }; n++; if (car !== pick) swap++;
  }
  return { seed, n, swap, last };
}
export const percent = (k: number, n: number): string => fmt((100 * k) / n, 1);
export type DoorGuess = 'same' | 'swap' | 'stay';
export const doorReply = (g: DoorGuess | '', p: Played): Said => {
  const seen = p.n ? `עד עכשיו החלפה ניצחה ב־$${percent(p.swap, p.n)}\\%$ מהמשחקים` : '';
  return answer(g, p.n >= 100, {
    ask: 'בחרו ניחוש, ואז שחקו.', go: 'שחקו לפחות $100$ משחקים.',
    options: {
      same: ['ניחשתם שאין הבדל.', `נשארו שתי דלתות, אבל הן לא שוות. ${seen}. מי שנשאר מנצח רק אם פגע כבר בבחירה הראשונה, וזה קורה בשליש מהפעמים.`],
      swap: ['ניחשתם שכדאי להחליף.', `כך יוצא. ${seen}, והחישוב נותן $\\frac23$. החלפה מנצחת בדיוק כשהבחירה הראשונה הייתה עז.`],
      stay: ['ניחשתם שכדאי להישאר.', `להישאר זה לנצח רק כשהבחירה הראשונה פגעה, בשליש מהפעמים. ${seen}, והחישוב נותן $\\frac23$.`],
    },
  });
};

export const TICKETS = 4;
/** The chance of each step on the way to "the winner is drawn in this place": first all the misses, then the hit. */
export const steps = (place: number): [number, number][] => [...Array.from({ length: place - 1 }, (_, i): [number, number] => [TICKETS - 1 - i, TICKETS - i]), [1, TICKETS + 1 - place]];
export const stepsTex = (place: number): string => steps(place).map(([a, b]) => (a === b ? '1' : `\\frac${a}${b}`)).join('\\cdot ');
export type TicketGuess = 'first' | 'last' | 'same';
export const ticketReply = (g: TicketGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז עברו מקום אחר מקום.', go: 'הזיזו עד המקום הרביעי.',
  options: {
    first: ['ניחשתם שעדיף להיות ראשונים.', 'לראשון יש סיכוי $\\frac14$, וגם לכל האחרים. מי שמגיע אחר כך מקבל שבר גדול יותר, אבל רק אם הפתק עוד לא יצא.'],
    last: ['ניחשתם שעדיף להיות אחרונים.', 'אם הפתק עוד לא יצא, האחרון זוכה בטוח. אבל זה קורה רק ברבע מהפעמים, ולכן הסיכוי שלו הוא $\\frac14$ כמו של כולם.'],
    same: ['ניחשתם שאין הבדל.', 'כך יוצא: בכל מקום $\\frac14$. השברים לאורך הדרך שונים, והמכפלה שלהם זהה.'],
  },
});
