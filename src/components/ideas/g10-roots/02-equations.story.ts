/** Numbers and replies of the page "איך מתקבלת תשובה שאינה פתרון". */
import { answer, type Said } from '../answer';

/** The two sides of √(x+3) = x − 3. */
export const left = (x: number): number => Math.sqrt(x + 3);
export const right = (x: number): number => x - 3;
export const PLACES = [-3, 1, 6] as const;
export type State = 'equal' | 'opposite' | 'none';
export const state = (x: number): State => (left(x) === right(x) ? 'equal' : left(x) === -right(x) ? 'opposite' : 'none');
export type GhostGuess = 'one' | 'two' | 'moves';
export const ghostReply = (g: GhostGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את $x$.', go: 'עברו גם ב־$x=1$ וגם ב־$x=6$.',
  options: {
    one: ['ניחשתם שרק מספר אחד מתאים.', 'ב־$6$ שני הגבהים הם $3$. ב־$1$ הם $2$ ו־$-2$: הישר פוגש את השיקוף ולא את השורש, ורק הריבועים שווים.'],
    two: ['ניחשתם ששניהם מתאימים.', 'הם מתאימים למשוואה בריבוע. במשוואה שלנו, ב־$1$ השורש הוא $2$ והישר בגובה $-2$. רק $6$ מתאים.'],
    moves: ['ניחשתם שאף אחד לא מתאים.', 'ב־$6$ השורש הוא $3$ וגם הישר בגובה $3$, וזה מתאים. ב־$1$ צדקתם: הגבהים נגדיים.'],
  },
});

/** How many times the line y = x + k meets the graph of the root. */
export const LINES = [-1, 0, 0.25, 0.5] as const;
export const meets = (k: number): number[] => { const d = 1 - 4 * k; if (d < 0) return []; return [...new Set([(1 - Math.sqrt(d)) / 2, (1 + Math.sqrt(d)) / 2])].filter((t) => t >= 0).map((t) => t * t); };
export type LineGuess = 'down' | 'same' | 'jump';
export const lineReply = (g: LineGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הרימו את הישר.', go: 'הרימו את הישר מהתחתית עד למעלה.',
  options: {
    down: ['ניחשתם שהמספר רק יורד.', 'בסוף הוא באמת יורד לאפס. אבל בדרך הוא עולה מאחת לשתיים, ברגע שהישר מגיע לקצה הגרף.'],
    same: ['ניחשתם שהמספר לא משתנה.', 'הוא משתנה שלוש פעמים: אחת, שתיים, אחת ואפס. הוא מתחלף בשני מקומות: כשהישר עובר בקצה הגרף, וכשהוא רק נוגע בו.'],
    jump: ['ניחשתם שהמספר עולה ואז יורד.', 'הוא עולה לשתיים כשהישר פוגש את הקצה $(0,0)$, ויורד כששתי הנקודות מתלכדות.'],
  },
});
