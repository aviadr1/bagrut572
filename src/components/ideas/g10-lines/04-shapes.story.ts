/** Numbers and replies of the page "משולש על קצה של עיפרון". */
import { type P } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

export const FIRST: P[] = [{ x: -5, y: -3 }, { x: 5, y: -3 }, { x: 0, y: 3 }];
export const centre = (v: P[]): P => ({ x: (v[0]!.x + v[1]!.x + v[2]!.x) / 3, y: (v[0]!.y + v[1]!.y + v[2]!.y) / 3 });
export const middle = (a: P, b: P): P => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
export type BalanceGuess = 'half' | 'double' | 'varies';
export const balanceReply = (g: BalanceGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז גררו קודקודים.', go: 'גררו לפחות שני קודקודים, ועקבו אחרי היחס.',
  options: {
    half: ['ניחשתם שהנקודה באמצע התיכון.', 'היא קרובה יותר לצלע. הצד של הצלע רחב וכבד יותר, והיחס הוא תמיד $2:1$ לטובת הקודקוד.'],
    double: ['ניחשתם פי $2$.', 'כך יוצא בכל משולש שתבנו: מהקודקוד עד לנקודת האיזון יש פי שניים ממה שנשאר עד לצלע.'],
    varies: ['ניחשתם שזה תלוי במשולש.', 'האורכים עצמם באמת משתנים בכל גרירה. היחס ביניהם לא: הוא תמיד $2:1$.'],
  },
});

export const BASE = 6, HIGH = 4;
export const area = (): number => (BASE * HIGH) / 2;
export const perimeter = (x: number): number => BASE + Math.hypot(x, HIGH) + Math.hypot(x - BASE, HIGH);
export const TOPS = [3, 0, 9, 12] as const;
export type SlideGuess = 'grow' | 'shrink' | 'same';
export const slideReply = (g: SlideGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז גררו את $C$ לאורך המסילה.', go: 'גררו את $C$ לכל המקומות שבטבלה.',
  options: {
    grow: ['ניחשתם שהשטח גדל.', 'ההיקף הוא שגדל, מ $16$ עד $25.86$. המשולש נמתח אבל גם נעשה צר, והשטח נשאר $12$.'],
    shrink: ['ניחשתם שהשטח קטן.', 'המשולש באמת נראה דק יותר. אבל הוא גם ארוך יותר, והשטח תלוי רק בבסיס ובגובה. שניהם לא השתנו, ולכן השטח נשאר $12$.'],
    same: ['ניחשתם שהשטח לא משתנה.', 'כך יוצא: הבסיס $6$, הגובה $4$, והשטח $12$ בכל מקום על המסילה. ההיקף לעומת זאת גדל בלי גבול.'],
  },
});
