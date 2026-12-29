/** Numbers and replies of the page "35 ראשים ו 94 רגליים". */
import { talk } from '../sequences/talk';

export const HEADS = 35; export const FEET = 94;
export const feet = (rabbits: number): number => 4 * rabbits + 2 * (HEADS - rabbits);
export const TRIED = [0, 1, 12] as const;
export type CageGuess = '12' | '17' | '23';
export const cageReply = talk<CageGuess>({
  start: 'בחרו ניחוש, ואז החליפו פסיונים בארנבים.',
  said: { '12': 'ניחשתם $12$ ארנבים.', '17': 'ניחשתם $17$ ארנבים.', '23': 'ניחשתם $23$ ארנבים.' },
  go: 'שנו את מספר הארנבים עד שיש $94$ רגליים.',
  why: {
    '12': 'בלי ארנבים יש $70$ רגליים. כל החלפה מוסיפה $2$, וחסרות $24$. לכן צריך $12$ החלפות.',
    '17': 'זה בערך חצי מהראשים, ואז היו $104$ רגליים, יותר מדי. מתחילים מ $70$, וכל ארנב מוסיף $2$. לכן יש $12$.',
    '23': 'המספר $23$ נכון, אבל הוא מספר הפסיונים. עם $23$ ארנבים היו $116$ רגליים. הארנבים הם $12$.',
  },
});

export const HALF = 10;
/** Meetings of x + y = 10 with xy = s: the sides of the rectangles. */
export const sides = (s: number): number[] => { const d = HALF ** 2 - 4 * s; return d < 0 ? [] : d === 0 ? [HALF / 2] : [(HALF - Math.sqrt(d)) / 2, (HALF + Math.sqrt(d)) / 2]; };
export const AREAS = [21, 25, 30] as const;
export type RopeGuess = 'yes' | 'one' | 'no';
export const ropeReply = talk<RopeGuess>({
  start: 'בחרו ניחוש, ואז הגדילו את השטח.',
  said: { yes: 'ניחשתם שיש כמה מלבנים כאלה.', one: 'ניחשתם שיש בדיוק אחד.', no: 'ניחשתם שאין מלבן כזה.' },
  go: 'הגדילו את השטח מ $16$ עד $30$, ועקבו אחרי נקודות המפגש.',
  why: {
    yes: 'לשטח קטן זה נכון: ב $21$ יש שתי נקודות. אבל ב $25$ הן מתאחדות, ומעבר לזה העקומה כבר לא פוגשת את הישר. ל $30$ אין אף מלבן.',
    one: 'מלבן אחד יש רק בשטח $25$, וזה הריבוע. שטח $30$ כבר גדול ממנו, והעקומה עוברת מעל הישר בלי לגעת.',
    no: 'השטח הגדול ביותר הוא $25$, של הריבוע. שם העקומה נוגעת בישר בנקודה אחת, וב $30$ היא כבר מעליו.',
  },
});
