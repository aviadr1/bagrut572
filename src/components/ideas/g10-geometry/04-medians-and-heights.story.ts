/** Numbers and replies of the page "משולש על קצה האצבע". The median is 12 long, so its balance point is 8 from the corner. */
import { answer } from '../answer';
import type { Said } from '../Story';

export const MEDIAN = 12, POINT = 8;
/** Degrees that the card leans, seen from the side: positive when the side of the base goes down. */
export const lean = (at: number): number => Math.max(-24, Math.min(24, (POINT - at) * 6));
export type SpotGuess = 'third' | 'half' | 'two';
export const SPOTS = ['third', 'half', 'two'] as const;
export const spotReply = (g: SpotGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את האצבע.', go: 'הזיזו את האצבע עד שהמשולש ישר.',
  options: {
    third: ['ניחשתם שליש מהקודקוד.', 'ליד הקודקוד המשולש צר וקל, ולכן צד הצלע נופל. האיזון נמצא הרבה יותר קרוב לצלע, אחרי שני שלישים.'],
    half: ['ניחשתם את אמצע התיכון.', 'באמצע צד הצלע עדיין כבד יותר, כי הוא רחב. צריך להתקרב אליו עוד, עד שני שלישים מהקודקוד.'],
    two: ['ניחשתם שני שלישים מהקודקוד.', 'שם המשולש התייצב. הצד הרחב כבד, ולכן האצבע צריכה להיות קרובה אליו.'],
  },
});

/** Part of the area, in percent, above a cut parallel to the base at the distance `at` from the corner along the median. */
export const above = (at: number): number => 100 * (at / MEDIAN) ** 2;
export type CutGuess = 'same' | 'top' | 'base';
export const CUTS = ['same', 'top', 'base'] as const;
export const cutReply = (g: CutGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את החתך.', go: 'הביאו את החתך בדיוק לנקודת האיזון.',
  options: {
    same: ['ניחשתם שני שטחים שווים.', 'דווקא לא. החתך דרך נקודת האיזון משאיר רק 44 אחוזים למעלה, כי שני שלישים בריבוע הם ארבע תשיעיות.'],
    top: ['ניחשתם שהחלק שליד הקודקוד גדול יותר.', 'הוא גבוה יותר, אבל צר. יש בו רק 44 אחוזים מהשטח, ובטרפז שליד הצלע 56.'],
    base: ['ניחשתם שהחלק שליד הצלע גדול יותר.', 'כך יצא: 56 אחוזים מול 44. הטרפז נמוך, אבל רחב יותר.'],
  },
});
