/** A group inside a group, and a table whose sums leave one number free. */
import { answer, type Said } from '../answer';

export type TellerGuess = 'teller' | 'both' | 'any';
export const tellerReply = (g: TellerGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז נסו להגדיל את מספר הפעילות.', go: 'הזיזו את מספר הפעילות עד הקצה.',
  options: {
    teller: ['ניחשתם ״פקידה בבנק״.', 'גם כשכל הפקידות פעילות, המספרים רק משתווים. מי שהיא גם פקידה וגם פעילה כבר נספרה בין הפקידות.'],
    both: ['ניחשתם ״פקידה וגם פעילה״.', 'הסיפור באמת מתאים לפעילה. אבל כל פקידה פעילה היא פקידה, ולכן הקבוצה הזאת לא יכולה להיות הגדולה. לכל היותר היא שווה.'],
    any: ['ניחשתם שזה תלוי בנתונים.', 'המספרים תלויים בנתונים, והסדר לא. ניסיתם את הקצה, וגם שם הפקידות הפעילות רק השתוו לכל הפקידות.'],
  },
});

export const SPORT = 60, MUSIC = 50, ALL = 100, STOPS = [10, 30, 50] as const;
export const cells = (both: number): { both: number; sport: number; music: number; none: number } => ({ both, sport: SPORT - both, music: MUSIC - both, none: ALL - SPORT - MUSIC + both });
export const possible = (both: number): boolean => Object.values(cells(both)).every((v) => v >= 0);
export type FreeGuess = 'zero' | 'one' | 'two';
export const freeReply = (g: FreeGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את המספר שבמשבצת ״גם וגם״.', go: 'עברו לפחות על שתיים משורות הטבלה הקטנה.',
  options: {
    zero: ['ניחשתם שהסכומים מספיקים.', 'אותם סכומים התאימו לכמה טבלאות שונות. בלי עוד מספר אי אפשר לדעת איזו מהן היא הכיתה הזאת.'],
    one: ['ניחשתם שחסר מספר אחד.', 'כך זה: הזזתם מספר אחד, ושלוש המשבצות האחרות נקבעו מיד לפי הסכומים.'],
    two: ['ניחשתם שחסרים שני מספרים.', 'מספיק אחד. ברגע שקבעתם את ״גם וגם״, כל שורה וכל עמודה נשארה עם משבצת חסרה אחת, וחיסור משלים אותה.'],
  },
});
