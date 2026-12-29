/** Numbers and replies of the page "חצי מהגובה בשליש מהזמן". */
import { answer, type Said } from '../answer';

const D = Math.PI / 180;
export const sinDeg = (t: number): number => Math.sin(t * D);
export const cosDeg = (t: number): number => Math.cos(t * D);

/** A quarter turn takes 90 seconds, one degree a second. */
export const TIMES = [0, 30, 45, 60, 90] as const;
export type WheelGuess = 'third' | 'half' | 'most';
export const wheelReply = (g: WheelGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז סובבו את הגלגל עד שנייה $30$.', go: 'סובבו עד שנייה $30$ וקראו את הגובה.',
  options: {
    third: ['ניחשתם $33\\%$.', 'זה היה נכון אילו עלו באותה מהירות כל הזמן. בהתחלה הקרון עולה כמעט ישר למעלה, ולכן אחרי שליש מהזמן הוא כבר ב $50\\%$.'],
    half: ['ניחשתם $50\\%$.', 'ב $30$ מעלות הגובה הוא בדיוק חצי מהרדיוס. בשליש האחרון של הזמן יתווספו רק $13\\%$.'],
    most: ['ניחשתם $67\\%$.', 'העלייה באמת מהירה בהתחלה, אבל לא עד כדי כך. אחרי שליש מהזמן הקרון ב $50\\%$, ואחרי חצי מהזמן ב $71\\%$.'],
  },
});

export const TILTS = [15, 30, 45, 60, 75] as const;
export type SquareGuess = 'up' | 'same' | 'down';
export const squareReply = (g: SquareGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז סובבו מ $30^\\circ$ ל $60^\\circ$.', go: 'סובבו עד $60^\\circ$ ועקבו אחרי הסכום.',
  options: {
    up: ['ניחשתם שיגדל.', 'הריבוע של הגובה גדל, מ $0.25$ ל $0.75$. הריבוע השני קטן בדיוק באותה מידה, והסכום נשאר $1$.'],
    same: ['ניחשתם שלא ישתנה.', 'מה שריבוע אחד מקבל, השני מאבד. פיתגורס אומר שיחד הם תמיד הריבוע של היתר, $1^2$.'],
    down: ['ניחשתם שיקטן.', 'הריבוע של המרחק באמת קטן, מ $0.75$ ל $0.25$. אבל הריבוע של הגובה גדל בדיוק באותה מידה, והסכום נשאר $1$.'],
  },
});
