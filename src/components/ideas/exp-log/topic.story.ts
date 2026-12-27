/** The lake of the topic opener: covered area doubles every day, full on day 30. */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

export const cover = (day: number): number => 2 ** (day - 30);
/** Sides of the covered corner of a 10 x 10 lake: each day back halves one side in turn. */
export const corner = (day: number): { w: number; h: number } => { const k = 30 - day; return { w: 10 / 2 ** Math.ceil(k / 2), h: 10 / 2 ** Math.floor(k / 2) }; };
export const percent = (day: number): string => { const v = 100 * cover(day); return v >= 10 ? fmt(v, 1) : v >= 0.1 ? fmt(v, 2) : v >= 0.0001 ? fmt(v, 4) : '\\lt0.0001'; };
export const LAKE_DAYS = [15, 23, 28, 29, 30] as const;

export type LakeGuess = 'd15' | 'd25' | 'd29';
export const lakeReply = (g: LakeGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו יום, ואז קדמו את הימים.', go: 'קדמו את הימים עד שהאגם יתכסה.',
  options: {
    d15: ['ניחשתם את יום $15$.', `זה חצי מהזמן, אבל לא חצי מהשטח. ביום $15$ היו מכוסים רק $${percent(15)}\\%$ מהאגם. החצי הגיע ביום $29$, הכפלה אחת לפני הסוף.`],
    d25: ['ניחשתם את יום $25$.', `צדקתם שזה קורה מאוחר, וזה עוד יותר מאוחר. ביום $25$ היו מכוסים $${percent(25)}\\%$. החצי הגיע ביום $29$, הכפלה אחת לפני הסוף.`],
    d29: ['ניחשתם את יום $29$.', 'כך יוצא כשהולכים מהסוף: אם מחר השטח יוכפל והאגם יהיה מלא, היום הוא חצי.'],
  },
});
