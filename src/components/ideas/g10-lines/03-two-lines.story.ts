/** Numbers and replies of the page "מי משיג את מי". */
import { answer, type Said } from '../answer';

/** The walker starts 6 km ahead and goes 4 km/h. */
export const HEAD = 6, WALK = 4;
export const catchTime = (v: number): number | null => (v > WALK ? HEAD / (v - WALK) : null);
export const SPEEDS = [10, 6, 5, 4] as const;
export type CatchGuess = 'bit' | 'double' | 'never';
export const catchReply = (g: CatchGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז שנו את המהירות לכל הערכים שבטבלה.', go: 'שנו את המהירות לכל הערכים שבטבלה.',
  options: {
    bit: ['ניחשתם קצת יותר.', 'המהירות באמת השתנתה רק מעט. אבל מה שסוגר את הפער הוא ההפרש בין המהירויות, והוא ירד מ $2$ ל $1$. לכן הזמן הוכפל, מ $3$ שעות ל $6$.'],
    double: ['ניחשתם פי שניים.', 'כך יוצא: ההפרש בין השיפועים ירד מ $2$ ל $1$, והזמן עלה מ $3$ שעות ל $6$. במהירות $4$ ההפרש אפס, והישרים מקבילים.'],
    never: ['ניחשתם שלא ישיגו.', 'כל עוד השיפוע גדול אפילו במעט, הישרים נפגשים. במהירות $5$ זה קורה אחרי $6$ שעות. רק במהירות $4$ הם מקבילים, ואין מפגש.'],
  },
});

export const HOUSE = { x: 0, y: 2 }, TENT = { x: 9, y: 4 };
export const path = (c: number): number => Math.hypot(c - HOUSE.x, HOUSE.y) + Math.hypot(TENT.x - c, TENT.y);
export const PLACES = [0, 3, 4.5, 9] as const;
export type RiverGuess = 'under' | 'middle' | 'other';
export const riverReply = (g: RiverGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז גררו את $C$ לאורך הנחל.', go: 'גררו את $C$ לכל המקומות שבטבלה.',
  options: {
    under: ['ניחשתם מתחת לבית.', 'כך מגיעים למים הכי מהר, אבל אחר כך נשארת דרך ארוכה עם הדלי: $11.85$ בסך הכול. הקצרה ביותר היא $10.82$, ב $x=3$.'],
    middle: ['ניחשתם באמצע.', 'קרוב מאוד, $10.95$. אבל האוהל רחוק מהנחל יותר מהבית, ולכן כדאי לזוז לכיוון הבית, עד $x=3$. שם הדרך $10.82$.'],
    other: ['ניחשתם מקום אחר.', 'כך יוצא: הדרך הקצרה ביותר עוברת ב $x=3$ ואורכה $10.82$. הדליקו את תמונת הראי ותראו למה דווקא שם.'],
  },
});
