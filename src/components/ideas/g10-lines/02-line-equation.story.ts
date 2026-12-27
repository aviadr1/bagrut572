/** Numbers and replies of the page "כביש של מאה אחוז". */
import { answer, type Said } from '../answer';

/** Angle in degrees of a road that climbs `percent` metres over 100 metres on the map. */
export const angle = (percent: number): number => (Math.atan(percent / 100) * 180) / Math.PI;
export const ROADS = [10, 35, 100, 200] as const;
export type RoadGuess = 'wall' | 'half' | 'mild';
export const roadReply = (g: RoadGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את הכביש לכל ארבע השורות שבטבלה.', go: 'הזיזו את הכביש לכל ארבע השורות שבטבלה.',
  options: {
    wall: ['ניחשתם קיר.', 'המילה ״מאה״ נשמעת כמו המקסימום. אבל זה יחס, לא חלק מתוך שלם: עולים כמו שמתקדמים, וזו זווית של $45^\\circ$. גם $200\\%$ עדיין אינו קיר.'],
    half: ['ניחשתם חצי הדרך לקיר, $45^\\circ$.', 'כך יוצא: על כל מטר קדימה עולים מטר. ומי שממשיך ל־$200\\%$ מגלה שהזווית לא הוכפלה.'],
    mild: ['ניחשתם עלייה רגילה.', '$10\\%$ היא עלייה רגילה, קרוב ל־$6^\\circ$. ב־$100\\%$ עולים על כל מטר קדימה מטר שלם, וזו זווית של $45^\\circ$.'],
  },
});

export const toF = (c: number): number => 32 + 1.8 * c;
export const gap = (c: number): number => 32 + 0.8 * c;
export const MARKS = [100, 50, 0, -20, -40] as const;
export type ScaleGuess = 'never' | 'zero' | 'cold';
export const scaleReply = (g: ScaleGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את הטמפרטורה.', go: 'הזיזו את הטמפרטורה למקומות שבטבלה, ועקבו אחרי ההפרש.',
  options: {
    never: ['ניחשתם שהמספרים לא נפגשים אף פעם.', 'מעל האפס זה באמת נראה כך, וההפרש רק גדל. אבל כשמתקררים הוא מצטמצם בקצב קבוע, ולכן הוא מוכרח להגיע לאפס: זה קורה ב־$-40$.'],
    zero: ['ניחשתם שהם נפגשים באפס.', 'באפס מעלות צלזיוס המדחום השני מראה $32$. האפסים של שני הסולמות נקבעו במקומות שונים, ולכן צריך לרדת עוד, עד $-40$.'],
    cold: ['ניחשתם שהם נפגשים מתחת לאפס.', 'כך יוצא: ב־$-40$ שני המדחומים מראים אותו מספר. ההפרש יורד ב־$4$ בכל $5$ מעלות, ומ־$32$ מגיעים לאפס אחרי $8$ צעדים כאלה.'],
  },
});
