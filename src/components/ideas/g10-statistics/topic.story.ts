/** Twenty dogs, some of them with three legs: how many have more legs than the average. */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

export const DOGS = 20;
export const legs = (three: number): number => (4 * (DOGS - three) + 3 * three) / DOGS;
export const above = (three: number): number => (three ? DOGS - three : 0);
export const STOPS = [0, 1, 5, 10] as const;
export type DogGuess = 'half' | 'all' | 'one';
export const dogReply = (g: DogGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז שנו את מספר הכלבים עם שלוש רגליים.', go: 'הזיזו את המחוון ובדקו מה קורה לממוצע.',
  options: {
    half: ['ניחשתם שהממוצע חוצה את הכלבים לשני חצאים.', `זה התפקיד של החציון. הממוצע כאן הוא $${fmt(legs(1))}$ רגליים, ו־$19$ מתוך $20$ הכלבים נמצאים מעליו.`],
    one: ['ניחשתם שרק מעטים מעל הממוצע.', `כאן זה הפוך. כלב אחד מוריד את הממוצע ל־$${fmt(legs(1))}$, וכל $19$ האחרים, עם $4$ רגליים, נשארים מעליו.`],
    all: ['ניחשתם שכמעט כולם מעל הממוצע.', `כך יוצא: ערך נמוך אחד מושך את הממוצע ל־$${fmt(legs(1))}$, ו־$19$ כלבים עם $4$ רגליים נמצאים מעליו.`],
  },
});
