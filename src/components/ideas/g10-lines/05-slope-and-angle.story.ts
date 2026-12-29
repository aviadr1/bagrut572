/** Numbers and replies of the page "אור על הקיר". */
import { answer, type Said } from '../answer';

export const slope = (deg: number): number => Math.tan((deg * Math.PI) / 180);
/** Distance to the wall, in metres. */
export const FAR = 10;
export const height = (deg: number): number => FAR * slope(deg);
export const TILTS = [20, 40, 60, 80] as const;
export type BeamGuess = 'double' | 'more' | 'seven';
export const beamReply = (g: BeamGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הרימו את הפנס.', go: 'עברו על כל ארבע הזוויות שבטבלה.',
  options: {
    double: ['ניחשתם פי $2$.', 'הזווית הוכפלה, והגובה קפץ מ $8.39$ ל $56.71$, כמעט פי $7$. הגובה הולך עם הטנגנס, והטנגנס לא גדל בקצב אחיד.'],
    more: ['ניחשתם פי $3$ בערך.', 'הכיוון נכון, יותר מפי $2$. אבל ליד האנך כל מעלה שווה המון: הגובה גדל כמעט פי $7$.'],
    seven: ['ניחשתם כמעט פי $7$.', 'כך יוצא: $56.71$ מול $8.39$. ובמעלות הבאות זה עוד מאיץ: ב $85^\\circ$ האור כבר בגובה $114$ מטר.'],
  },
});

export const OPEN = 20;
export const difference = (low: number): number => slope(low + OPEN) - slope(low);
export const LOWS = [0, 20, 40, 60] as const;
export type GapGuess = 'same' | 'grow' | 'shrink';
export const gapReply = (g: GapGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז סובבו את שני הישרים יחד.', go: 'סובבו לכל ארבעת המצבים שבטבלה.',
  options: {
    same: ['ניחשתם שההפרש קבוע.', 'הזווית היא שנשארת קבועה. הפרש השיפועים גדל מ $0.36$ עד $3.94$, ולכן הוא לא יכול למדוד אותה.'],
    grow: ['ניחשתם שההפרש יגדל.', 'כך יוצא: מ $0.36$ עד $3.94$, ובכל המצבים הזווית היא $20^\\circ$. מי שרוצה זווית חייב לחסר זוויות.'],
    shrink: ['ניחשתם שההפרש יקטן.', 'קורה ההפך. ככל שהישרים תלולים יותר, אותן $20^\\circ$ שוות הפרש גדול יותר: $0.36$ בהתחלה, $3.94$ בסוף.'],
  },
});
