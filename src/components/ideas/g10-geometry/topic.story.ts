/** Numbers and replies of the opener of the topic: frames of bars with a bolt in each corner. */
import { answer } from '../answer';
import type { Said } from '../Story';

export type BarGuess = 'zero' | 'one' | 'two';
export const BARS = ['zero', 'one', 'two'] as const;
export const barReply = (g: BarGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז דחפו את המסגרת.', go: 'דחפו את המסגרת בלי מוט נוסף, ואז הוסיפו מוט ודחפו שוב.',
  options: {
    zero: ['ניחשתם שלא צריך להוסיף דבר.', 'בלי מוט נוסף הריבוע נטה והפך למעוין, אף שאורכי המוטות לא השתנו. מוט אלכסוני אחד עצר אותו.'],
    one: ['ניחשתם מוט אחד.', 'מוט אלכסוני אחד הספיק. הוא חילק את המסגרת לשני משולשים, ומשולש לא יכול לשנות צורה.'],
    two: ['ניחשתם שני מוטות.', 'כבר מוט אלכסוני אחד עצר את הדחיפה. השני לא היה מזיק, אבל אין בו צורך.'],
  },
});
/** Bars that have to be added inside a frame with n corners: n-3, and then there are n-2 triangles. */
export const need = (n: number): number => n - 3;
export type SixGuess = 'two' | 'three' | 'six';
export const SIX = ['two', 'three', 'six'] as const;
export const sixReply = (g: SixGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הוסיפו מוטות.', go: 'הביאו את המסגרת עם 6 הפינות למצב שהיא לא זזה.',
  options: {
    two: ['ניחשתם שני מוטות.', 'אחרי שני מוטות עוד נשאר מרובע פתוח אחד, והוא מתנדנד. המוט השלישי סגר גם אותו.'],
    three: ['ניחשתם שלושה מוטות.', 'כך יצא. שלושה מוטות חילקו את המסגרת לארבעה משולשים.'],
    six: ['ניחשתם שישה מוטות.', 'חצי מזה הספיק. שלושה מוטות מפינה אחת כבר מחלקים הכול למשולשים.'],
  },
});
