/** Two facts about distance from the mean: signed distances cancel, and four points in 0..10 spread the most when they sit at both ends. */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

export const mean = (v: readonly number[]): number => v.reduce((a, b) => a + b, 0) / v.length;
export const devs = (v: readonly number[]): number[] => v.map((x) => x - mean(v));
export const sd = (v: readonly number[]): number => Math.sqrt(mean(devs(v).map((d) => d * d)));
/** What is above the mean and what is below it, each as a positive number. */
export const above = (v: readonly number[]): number => devs(v).reduce((s, d) => s + Math.max(0, d), 0);
export const below = (v: readonly number[]): number => devs(v).reduce((s, d) => s + Math.max(0, -d), 0);

export const START = [1, 4, 5, 6] as const;
export const MOVES = 4;
export type ZeroGuess = 'most' | 'far' | 'never';
export const zeroReply = (g: ZeroGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז גררו נקודות.', go: `נסו לפחות ${MOVES} מצבים שונים.`,
  options: {
    most: ['ניחשתם שהרבה נקודות מימין יטו את הסכום.', 'כשנקודות זזות ימינה גם הממוצע זז ימינה, ואז מי שנשאר מאחור רחוק ממנו יותר. הסכום חוזר ל $0$.'],
    far: ['ניחשתם שנקודה רחוקה אחת תטה את הסכום.', 'נקודה רחוקה מוסיפה הרבה מצד אחד, אבל היא גם מושכת את הממוצע. כל האחרות יחד משלימות בדיוק את אותו מספר מהצד השני.'],
    never: ['ניחשתם שהסכום תמיד $0$.', 'כך יוצא בכל מצב. הממוצע הוא המקום היחיד שבו החוסר והעודף שווים.'],
  },
});

export const LIMIT = 10;
export const PLANS = { even: [0, 3, 7, 10], middle: [0, 5, 5, 10], ends: [0, 0, 10, 10] } as const;
export type Plan = keyof typeof PLANS;
export const planOf = (v: readonly number[]): Plan | undefined => (Object.keys(PLANS) as Plan[]).find((k) => [...v].sort((a, b) => a - b).join() === PLANS[k].join());
const s = (k: Plan) => fmt(sd(PLANS[k]));
export const wideReply = (g: Plan | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז סדרו את הנקודות.', go: 'בדקו את שלושת הסידורים. אפשר בכפתורים ואפשר בגרירה.',
  options: {
    even: ['ניחשתם פיזור במרווחים דומים.', `שם $S\\approx${s('even')}$. הנקודות $3$ ו $7$ קרובות לממוצע ומקטינות. בשני הקצוות $S=${s('ends')}$.`],
    middle: ['ניחשתם שניים בקצוות ושניים באמצע.', `זה דווקא הקטן מבין השלושה, $S\\approx${s('middle')}$. שתי הנקודות ב $5$ עומדות על הממוצע ותורמות $0$.`],
    ends: ['ניחשתם שניים בכל קצה.', `כך יוצא הפיזור הגדול ביותר, $S=${s('ends')}$. כל נקודה רחוקה $5$ מהממוצע, ואי אפשר להתרחק יותר.`],
  },
});
