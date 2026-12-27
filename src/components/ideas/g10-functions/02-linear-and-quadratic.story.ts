/** Numbers and replies of the page "הכדור סופר אחת, שלוש, חמש". No React. */
import { answer, type Said } from '../answer';

/** A ball dropped from rest. Lengths in units of the first fall. */
export const TICKS = [1, 2, 3, 4, 5];
export const fallen = (t: number): number => t * t;
export const added = (t: number): number => fallen(t) - fallen(t - 1);
export type StepGuess = 'one' | 'two' | 'three';
export const STEP_GUESSES: StepGuess[] = ['one', 'two', 'three'];
export const stepReply = (g: StepGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז העבירו את הזמן פעימה אחרי פעימה.', go: 'המשיכו עד הפעימה השלישית לפחות.',
  options: {
    one: ['ניחשתם יחידה אחת, כמו בפעימה הראשונה.', 'כך נופל משהו במהירות קבועה. הכדור מאיץ: בפעימה השנייה הוא עבר $3$ יחידות ובשלישית $5$.'],
    two: ['ניחשתם שתי יחידות, פי שניים.', 'הוא באמת האיץ, ואפילו יותר: $3$ יחידות. אחרי שתי פעימות הסכום הוא $4$. בפעימה השלישית נוספו $5$.'],
    three: ['ניחשתם שלוש יחידות.', 'כך יצא, ובפעימה השלישית $5$. בכל פעם נוספות $2$ יחידות יותר מבפעם הקודמת, והסכומים הם $1,4,9$.'],
  },
});

/** A rectangle with perimeter 20: sides 5+d and 5-d. */
export const HALF = 10;
export const area = (d: number): number => (5 + d) * (5 - d);
export const D_ROWS = [0, 1, 2, 3, 4];
export type AreaGuess = 'same' | 'more' | 'less';
export const AREA_GUESSES: AreaGuess[] = ['same', 'more', 'less'];
export const areaReply = (g: AreaGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את הצלע לשני הכיוונים.', go: 'בדקו גם מלבן רחב מהריבוע וגם מלבן גבוה ממנו.',
  options: {
    same: ['ניחשתם שהשטח לא ישתנה.', 'ההיקף באמת נשאר $20$, אבל השטח קטן. מה שמוסיפים מצד אחד קצר ממה שמורידים מהצד השני, וההבדל הוא הריבוע הקטן שחסר.'],
    more: ['ניחשתם שהשטח יגדל.', 'צלע אחת באמת התארכה, אבל השנייה התקצרה באותה מידה. ב־$6\\times4$ השטח $24$, פחות מ־$25$.'],
    less: ['ניחשתם שהשטח יקטן.', 'כך קורה בשני הכיוונים, ובאותה מידה: $6\\times4$ ו־$4\\times6$ נותנים שניהם $24$. תמיד חסר ריבוע קטן.'],
  },
});
