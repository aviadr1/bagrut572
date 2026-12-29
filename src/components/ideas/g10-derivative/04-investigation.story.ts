/** Numbers and replies of the idea page of g10-derivative/04-investigation. */
import { answer, type Said } from '../answer';

/** Path with a terrace at 2 and a top at 5. */
export const trail = (x: number) => -(x ** 4) / 4 + 3 * x ** 3 - 12 * x * x + 20 * x;
export const steep = (x: number) => (x - 2) ** 2 * (5 - x);
export type FogGuess = 'yes' | 'no' | 'unknown';
export const fogReply = (g: FogGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז המשיכו ללכת.', go: 'המשיכו ללכת עד סוף השביל.',
  options: {
    yes: ['ניחשתם שזו הפסגה.', 'אחרי המקום השטוח ב $x=2$ השביל המשיך לעלות. זו הייתה מדרגה. הפסגה הגיעה רק ב $x=5$, ושם העלייה הפכה לירידה.'],
    no: ['ניחשתם שזו לא הפסגה.', 'בשביל הזה צדקתם: אחרי $x=2$ המשיכו לעלות. אבל ב $x=5$ הקרקע שוב שטוחה, והפעם זו כן פסגה. שטוח לבדו לא מכריע.'],
    unknown: ['ניחשתם שעוד אי אפשר לדעת.', 'ב $x=2$ וב $x=5$ הקרקע הרגישה אותו דבר, ורק הצעד הבא הראה את ההבדל: פעם המשיכו לעלות, ופעם התחילו לרדת.'],
  },
});

/** Two hills: tops at 1 (37 m) and at 4 (64 m), a saddle at 2 (32 m). */
export const land = (x: number) => -3 * x ** 4 + 28 * x ** 3 - 84 * x * x + 96 * x;
export const LEVELS = [32, 37, 64] as const;
/** How many times the shore line meets the profile at height k, for k>0. */
export const shores = (k: number): number => (k > 64 ? 0 : k === 64 ? 1 : k > 37 ? 2 : k === 37 ? 3 : k > 32 ? 4 : k === 32 ? 3 : 2);
export const islands = (k: number): number => (k >= 64 ? 0 : k >= 37 || k <= 32 ? 1 : 2);
export type SeaGuess = 'always' | 'heights' | 'end';
export const seaReply = (g: SeaGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז העלו את המים.', go: 'העלו את המים לאט, עד שכל היבשה מכוסה.',
  options: {
    always: ['ניחשתם שהמספר משתנה כל הזמן.', 'מה שמשתנה כל הזמן הוא המקום של קו החוף. המספר נשאר קבוע לאורך עשרות מטרים, ומשתנה רק בגבהים $32$, $37$ ו $64$.'],
    heights: ['ניחשתם שרק בגבהים של פסגות ועמקים.', 'המספר השתנה ב $32$, גובה העמק, וב $37$ וב $64$, גובהי הפסגות. בכל שאר הזמן קווי החוף רק זזו.'],
    end: ['ניחשתם שרק בסוף.', 'בסוף הכול באמת נעלם, בגובה $64$. אבל כבר ב $32$ האי נחצה לשניים, וב $37$ אחד מהם נעלם.'],
  },
});
