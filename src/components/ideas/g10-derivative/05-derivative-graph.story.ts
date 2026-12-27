/** Numbers and replies of the idea page of g10-derivative/05-derivative-graph. */
import { answer, type Said } from '../answer';

/** Speed of the boat (km per hour, minus = back to the harbour) and its distance from the harbour (km). */
export const speed = (t: number) => t * (4 - t);
export const way = (t: number) => 2 * t * t - t ** 3 / 3;
export const END = 5;
export type FarGuess = 'two' | 'four' | 'five';
export const farReply = (g: FarGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הפעילו את השעון.', go: 'הזיזו את השעון עד סוף ההפלגה.',
  options: {
    two: ['ניחשתם בשעה $2$.', 'בשעה $2$ הסירה הייתה הכי מהירה, ולכן המרחק גדל אז הכי מהר. אבל הוא המשיך לגדול עד שעה $4$, כל זמן שהמהירות הייתה חיובית.'],
    four: ['ניחשתם בשעה $4$.', 'עד אז המהירות חיובית והמרחק גדל. בשעה $4$ היא חוצה את האפס, והסירה מסתובבת. לכן שם המרחק הגדול ביותר.'],
    five: ['ניחשתם בסוף, בשעה $5$.', 'אחרי שעה $4$ המהירות שלילית: הסירה כבר חוזרת לנמל, והמרחק קטן. המרחק הגדול ביותר היה כשהמהירות חצתה את האפס.'],
  },
});

/** The second boat starts further away by a gap that the student picks. */
export const second = (t: number, gap: number) => way(t) + gap;
export type PairGuess = 'same' | 'gap' | 'grows';
export const pairReply = (g: PairGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הפליגו.', go: 'הזיזו את השעון עד הסוף. אחר כך שנו את נקודת ההתחלה.',
  options: {
    same: ['ניחשתם שיגיעו לאותו מקום.', 'הן עשו אותה דרך, אבל מנקודות שונות. ההפרש שהיה בהתחלה נשאר בדיוק אותו הפרש בסוף. ממד המהירות אי אפשר לדעת עליו.'],
    gap: ['ניחשתם שההפרש יישאר.', 'בכל רגע שתיהן זזו באותה מהירות, ולכן ההפרש לא גדל ולא קטן. שני גרפים שונים, ונגזרת אחת.'],
    grows: ['ניחשתם שההפרש יגדל.', 'כדי שהוא יגדל, אחת מהן צריכה להיות מהירה יותר. כאן המהירויות שוות בכל רגע, ולכן ההפרש קבוע.'],
  },
});
