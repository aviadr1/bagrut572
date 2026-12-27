/** Numbers and replies of the opener of g10-derivative. */
import { answer, type Said } from '../answer';

export const ZOOMS = [1, 10, 100, 1000] as const;
/** Half of the width of the window at zoom z. */
export const half = (z: number): number => 2 / z;
/** How far the parabola leaves its tangent at the edge of the window, in percent of the width of the window. */
export const bend = (z: number): number => (100 * half(z) ** 2) / (2 * half(z));
export type ZoomGuess = 'more' | 'same' | 'straight';
export const zoomReply = (g: ZoomGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הגדילו.', go: 'הגדילו עד פי $1000$ ובדקו.',
  options: {
    more: ['ניחשתם שהוא ייראה עקום יותר.', 'ההגדלה מגדילה הכול, אבל על המסך נשאר קטע קצר יותר ויותר. בקטע קצר הגרף מספיק לשנות כיוון רק מעט, ולכן הוא נראה ישר.'],
    same: ['ניחשתם שהוא ייראה אותו דבר.', 'כך זה בקו ישר, וגם בפינה: נסו את הגרף השני. בפרבולה העיקול נעלם, ובהגדלה פי $1000$ נשארת ממנו עשירית האחוז.'],
    straight: ['ניחשתם שהוא ייראה כמעט ישר.', 'וזה מה שרואים. בכל הגדלה פי $10$ העיקול שנשאר על המסך קטן פי $10$.'],
  },
});
