/** Numbers and replies of the page "השורש מחזיר מהשטח אל הצלע". */
import { answer, type Said } from '../answer';

export const AREAS = [0.01, 0.25, 1, 4] as const;
export type SideGuess = 'sixteenth' | 'eighth' | 'half';
export const sideReply = (g: SideGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הקטינו את השטח.', go: 'הקטינו את השטח עד $\\frac14$.',
  options: {
    sixteenth: ['ניחשתם $\\frac1{16}$.', 'זה $\\frac14$ בריבוע, כלומר הכיוון ההפוך. הצלע היא $\\frac12$, כי חצי כפול חצי הוא רבע.'],
    eighth: ['ניחשתם $\\frac18$.', 'זה חצי מהמספר $\\frac14$. ריבוע שצלעו $\\frac18$ קטן בהרבה: שטחו $\\frac1{64}$. הצלע היא $\\frac12$.'],
    half: ['ניחשתם $\\frac12$.', 'חצי כפול חצי הוא רבע. הצלע יצאה גדולה מהשטח, וכך זה בכל ריבוע שקטן מריבוע היחידה.'],
  },
});

/** The gate: which x may enter the square root of 9 - x. */
export const inside = (x: number): number => 9 - x;
export type GateGuess = 'zero' | 'nine' | 'never';
export const gateReply = (g: GateGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את $x$ ימינה.', go: 'הזיזו את $x$ ימינה, אל מעבר ל־$9$.',
  options: {
    zero: ['ניחשתם שהוא נגמר ב־$0$.', 'ב־$0$ נגמרים המספרים השליליים, אבל השורש לא רואה את $x$. הוא רואה את $9-x$, וזה מתאפס רק ב־$9$.'],
    nine: ['ניחשתם שהוא נגמר ב־$9$.', 'שם $9-x$ מתאפס, ומיד אחריו הוא שלילי. משמאל אין גבול: ב־$-7$ יש מתחת לשורש $16$.'],
    never: ['ניחשתם שהוא לא נגמר.', 'שמאלה הוא באמת לא נגמר. ימינה הוא נעצר ב־$9$, כי אחריו מתחת לשורש יש מספר שלילי.'],
  },
});

/** The parabola x² + c that sinks. */
export const LEVELS = [4, 1, 0, -1, -4, -9] as const;
export const gap = (c: number): number => (c < 0 ? 2 * Math.sqrt(-c) : 0);
export type SinkGuess = 'below' | 'axis' | 'torn';
export const sinkReply = (g: SinkGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הורידו את הפרבולה.', go: 'הורידו את הקודקוד אל מתחת לציר.',
  options: {
    below: ['ניחשתם שגם השורש יירד מתחת לציר.', 'שורש אף פעם אינו שלילי. היכן שהפרבולה מתחת לציר אין לו ערך, ולכן נפער שם רווח.'],
    axis: ['ניחשתם שהוא יישאר על הציר.', 'על הציר הגובה הוא $0$, וזה השורש של $0$. למספר שלילי אין שורש בכלל, גם לא $0$. לכן יש שם רווח.'],
    torn: ['ניחשתם שהוא ייקרע.', 'שני הענפים מתחילים היכן שהפרבולה חוצה את הציר. ככל שהיא יורדת, הרווח מתרחב.'],
  },
});
