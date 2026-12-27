/** Numbers and replies of the page "אותו קו, שני סיפורים". No React. */
import { answer, type Said } from '../answer';
import { broken, type Pt } from '../../../data/topics/g10-functions/graphs';

/** One line, two names for its vertical axis. Hours, and km or km/h. */
export const LINE: Pt[] = [[0, 0], [2, 60], [4, 60], [5, 0]];
export type Axis = 'far' | 'speed';
export const height = broken(LINE);
/** Distance from home. When the line is a speed, it is the way driven so far. */
export function place(axis: Axis, t: number): number {
  if (axis === 'far') return height(t);
  return t <= 2 ? 15 * t * t : t <= 4 ? 60 + 60 * (t - 2) : 180 + 60 * (t - 4) - 30 * (t - 4) ** 2;
}
export const ROAD = 210;
export type FlatGuess = 'stands' | 'drives' | 'unknown';
export const FLAT_GUESSES: FlatGuess[] = ['stands', 'drives', 'unknown'];
export const flatReply = (g: FlatGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את השעה בשני המצבים.', go: 'עברו על הקטע האופקי, משעה $2$ עד שעה $4$, גם כשהציר הוא מרחק וגם כשהוא מהירות.',
  options: {
    stands: ['ניחשתם שהיא עומדת.', 'זה מה שקורה כשהציר מראה מרחק: $60$ קילומטרים, והמספר לא משתנה. כשהציר מראה מהירות, אותו קו הוא נסיעה של $120$ קילומטרים.'],
    drives: ['ניחשתם שהיא נוסעת במהירות קבועה.', 'זה מה שקורה כשהציר מראה מהירות. כשהציר מראה מרחק מהבית, אותו קו אומר שהמרחק לא משתנה, והמכונית על הכביש שלנו עומדת.'],
    unknown: ['ניחשתם שאי אפשר לדעת.', 'כך זה, כל עוד הציר בלי שם. כשהוא מרחק היא עומדת, וכשהוא מהירות היא עברה $120$ קילומטרים. הקו לא השתנה, רק השאלה שהוא עונה עליה.'],
  },
});

/** Goods sold and bought by an imaginary country. Both lines rise all the time. */
export const SOLD: Pt[] = [[0, 4], [4, 5], [10, 11]];
export const BOUGHT: Pt[] = [[0, 2], [4, 7], [10, 9]];
export const sold = broken(SOLD), bought = broken(BOUGHT);
export const balance = (t: number): number => sold(t) - bought(t);
export const YEARS = [0, 2, 4, 7, 10];
export type GapGuess = 'up' | 'down' | 'turns';
export const GAP_GUESSES: GapGuess[] = ['up', 'down', 'turns'];
export const gapReply = (g: GapGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז עברו על כל השנים.', go: 'הזיזו את השנה עד הסוף, ועקבו אחרי הקטע שבין שני הקווים.',
  options: {
    up: ['ניחשתם שגם המאזן עולה כל הזמן.', 'שני הקווים עולים, אבל עד שנה $4$ הקניות עולות מהר יותר. לכן המאזן יורד מ־$2$ ל־$-2$, ורק אחר כך עולה.'],
    down: ['ניחשתם שהמאזן יורד כל הזמן.', 'כך זה עד שנה $4$. משם המכירות עולות מהר יותר מהקניות, והמאזן מטפס מ־$-2$ חזרה ל־$2$.'],
    turns: ['ניחשתם שהוא יורד ואז עולה.', 'כך יצא: $2$, אחר כך $-2$, ושוב $2$. הכיוון מתחלף בשנה $4$, אף שבשום קו משני הקווים אין מפנה כזה.'],
  },
});
