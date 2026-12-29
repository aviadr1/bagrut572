/** Five houses on one street and one stop: which place makes the shortest walk for all of them together. */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

export const HOUSES = [0, 1, 2, 5, 12] as const;
export const mean = (v: readonly number[]): number => v.reduce((a, b) => a + b, 0) / v.length;
export const middle = (v: readonly number[]): number => [...v].sort((a, b) => a - b)[(v.length - 1) / 2]!;
/** All five walks together. */
export const walk = (v: readonly number[], stop: number): number => v.reduce((s, h) => s + Math.abs(h - stop), 0);
export const PLACES = [2, 4, 6] as const;
export type StopGuess = 'median' | 'mean' | 'half';
export const stopReply = (g: StopGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את התחנה לאורך הרחוב.', go: 'בדקו לפחות את שלושת המקומות שבטבלה.',
  options: {
    median: ['ניחשתם את החציון, $2$.', 'שם ההליכה המשותפת היא הקצרה ביותר, $16$. בכל צעד ימינה שלושה בתים מתרחקים, ורק שניים מתקרבים.'],
    mean: ['ניחשתם את הממוצע, $4$.', 'ההליכה המשותפת משם היא $18$. מ $2$ היא רק $16$. הממוצע נמשך אל הבית הרחוק, ולכן שלושת הבתים שמשמאל הולכים יותר.'],
    half: ['ניחשתם את האמצע בין הקצוות, $6$.', 'ההליכה המשותפת משם היא $22$, הארוכה מבין השלוש. ארבעה בתים נמצאים משמאל לתחנה הזאת.'],
  },
});

/** The last house moves away. */
export const moved = (last: number): number[] => [...HOUSES.slice(0, -1), last];
export const FAR = [12, 22, 32, 42] as const;
export type FarGuess = 'both' | 'mean' | 'none';
export const farReply = (g: FarGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הרחיקו את הבית הימני.', go: 'הרחיקו את הבית עד הקצה, ל $42$.',
  options: {
    both: ['ניחשתם ששני המדדים יזוזו.', `הממוצע זז מ $4$ ל $${fmt(mean(moved(42)))}$. החציון נשאר $2$, כי הבית השלישי בתור הוא אותו בית.`],
    mean: ['ניחשתם שרק הממוצע יזוז.', `כך קורה: הוא עובר מ $4$ ל $${fmt(mean(moved(42)))}$, מעבר לארבעה מתוך חמשת הבתים. החציון תלוי רק בסדר, ולכן נשאר $2$.`],
    none: ['ניחשתם ששניהם יישארו.', `החציון באמת נשאר $2$. אבל סכום המיקומים גדל ב $30$, והממוצע עובר מ $4$ ל $${fmt(mean(moved(42)))}$.`],
  },
});
