/** Numbers and replies of the page "הדרך המתונה במעלה ההר". */
import type { Said } from '../Story';
import { rad } from '../../../lib/plot/math';
import { answer } from '../vectors/moment';

const deg = (r: number) => (r * 180) / Math.PI; const unit = (x: number) => Math.min(1, Math.max(-1, x));
export const HILL = 30;
/** Height gained on each metre of road that turns `off` degrees from the steepest direction, and the angle of the road. */
export const gain = (off: number): number => Math.sin(rad(HILL)) * Math.cos(rad(off));
export const slope = (off: number): number => deg(Math.asin(unit(gain(off))));
export const TURNS = [0, 30, 60, 90] as const;
export type RoadGuess = 'same' | 'half' | 'third';
export const roadReply = (g: RoadGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז סובבו את הדרך.', todo: 'סובבו את הדרך עד $60^\\circ$ מהכיוון התלול.',
  said: { same: 'ניחשתם $30^\\circ$.', half: 'ניחשתם בערך $15^\\circ$.', third: 'ניחשתם $10^\\circ$.' },
  end: { same: 'זו הזווית של המישור, והיא מתקבלת רק בכיוון התלול ביותר. בסטייה של $60^\\circ$ הדרך עולה ב־$14.5^\\circ$ בלבד.', half: 'יוצא $14.5^\\circ$. הגובה שמרוויחים בכל מטר ירד בדיוק לחצי, מ־$0.5$ ל־$0.25$. הזווית ירדה טיפה יותר.', third: 'עברנו שני שלישים מהדרך אל האופקי, אבל השיפוע לא יורד בקצב קבוע. בהתחלה הוא כמעט לא משתנה. ב־$60^\\circ$ הוא עדיין $14.5^\\circ$.' },
});

export const ROD = 40;
/** Angle between the rod and a line in the floor that is `off` degrees from the shadow of the rod. */
export const between = (off: number): number => deg(Math.acos(unit(Math.cos(rad(ROD)) * Math.cos(rad(off)))));
export type RodGuess = 'shadow' | 'across' | 'all';
export const rodReply = (g: RodGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז סובבו את הישר שברצפה.', todo: 'סובבו את הישר מ־$0^\\circ$, על הצל, ועד $90^\\circ$.',
  said: { shadow: 'ניחשתם את הצל.', across: 'ניחשתם את הישר שמאונך לצל.', all: 'ניחשתם שהזווית שווה עם כולם.' },
  end: { shadow: 'עם הצל יש $40^\\circ$. כל סטייה ממנו מגדילה את הזווית, עד $90^\\circ$ בישר שמאונך לצל.', across: 'יצא הפוך: איתו הזווית היא הגדולה ביותר, $90^\\circ$. הקטנה ביותר היא עם הצל, $40^\\circ$.', all: 'זה נכון רק למוט זקוף. מוט נטוי קרוב יותר לצד שאליו הוא נוטה: $40^\\circ$ עם הצל, ו־$90^\\circ$ עם הישר שמאונך לו.' },
});

/** Right pyramid on a square of side 6. */
export const HALF = 3;
export const faceAngle = (h: number): number => deg(Math.atan(h / HALF));
export const edgeAngle = (h: number): number => deg(Math.atan(h / (HALF * Math.SQRT2)));
export const TOPS = [2, 3, 6] as const;
export type SteepGuess = 'edge' | 'face' | 'depends';
export const steepReply = (g: SteepGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז שנו את גובה הפירמידה.', todo: 'בדקו גם פירמידה נמוכה, בגובה $2$, וגם גבוהה, בגובה $6$.',
  said: { edge: 'ניחשתם את המקצוע.', face: 'ניחשתם את הפאה.', depends: 'ניחשתם שזה תלוי בגובה.' },
  end: { edge: 'הפאה תלולה יותר בכל גובה. המקצוע עולה לאותו קודקוד, אבל מתחיל בפינה, רחוק יותר ממרכז הבסיס.', face: 'כך זה בכל גובה. שניהם עולים לאותו קודקוד, והמקצוע מתחיל בפינה, רחוק יותר ממרכז הבסיס.', depends: 'שתי הזוויות באמת משתנות עם הגובה, אבל הסדר ביניהן לא. הפינה תמיד רחוקה ממרכז הבסיס יותר מאמצע הצלע, ולכן הפאה תלולה יותר.' },
});
