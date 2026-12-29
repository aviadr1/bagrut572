/** Numbers and replies of the page "למה שרפרף עם שלוש רגליים לא מתנדנד". */
import type { Said } from '../Story';
import { snap, v3, type V3 } from '../../../lib/plot/math';
import { answer } from './moment';

/** Heights of the first three posts A, B, C; the posts stand on the corners of a square in the order A, B, C, D. */
export const FLOORS = [[1, 0.6, 1.4], [1.6, 1.2, 0.6], [0.8, 1.4, 1.8]] as const;
/** Height of the board through A, B, C above the fourth corner: opposite corners of a parallelogram have equal sums. */
export const needed = (f: readonly number[]): number => snap(f[0]! + f[2]! - f[1]!, 0.01);
export type LegGuess = 'every' | 'one' | 'none';
export const legReply = (g: LegGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז שנו את גובה העמוד הרביעי.', todo: 'שנו את גובה העמוד הרביעי עד שהרווח יהיה $0$.',
  said: { every: 'ניחשתם שבכל גובה.', one: 'ניחשתם שבגובה אחד.', none: 'ניחשתם שבאף גובה.' },
  end: { every: 'שלושת הראשונים נגעו כל הזמן, בלי שהתאמצנו. הרביעי נגע רק בגובה אחד מדויק. בכל גובה אחר נשאר רווח, או שהוא דוחף את הלוח.', one: 'זה הגובה שמצאתם. שלושה עמודים כבר קבעו איפה הלוח, ולרביעי לא נשארה בחירה.', none: 'יש גובה כזה, ומצאתם אותו. אבל הוא יחיד, ולכן ברצפה אמיתית הוא יקרה רק במקרה.' },
});

export const NORMAL: V3 = [2, 1, 2];
/** Distance of the plane 2x + y + 2z = k from the origin. */
export const depth = (k: number): number => Math.abs(k) / v3.len(NORMAL);
export const SHIFTS = [0, 4, 8] as const;
export type ShiftGuess = 'tilt' | 'move' | 'both';
export const shiftReply = (g: ShiftGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז הגדילו את המספר.', todo: 'הביאו את המספר ל $8$ והשוו למישור המקווקו.',
  said: { tilt: 'ניחשתם שהמישור ייטה.', move: 'ניחשתם שהמישור יזוז בלי לנטות.', both: 'ניחשתם שהוא גם יזוז וגם ייטה.' },
  end: { tilt: 'הוא נשאר מקביל למישור המקווקו. את הנטייה קובעים המקדמים $2,1,2$, ובהם לא נגענו.', move: 'הוא התרחק מהראשית מ $1.33$ ל $2.67$, והחץ $(2,1,2)$ נשאר מאונך לו.', both: 'הוא באמת זז, מ $1.33$ ל $2.67$ מהראשית. אבל הוא נשאר מקביל למישור המקווקו, כי המקדמים $2,1,2$ לא השתנו.' },
});

export const LAMP = 3;
/** The fly is at (2,0,z). t where the ray from the lamp (0,0,3) meets the floor, and x of the shadow; null when the ray is level. */
export const shadow = (z: number): { t: number; x: number } | null => (z >= LAMP ? null : { t: LAMP / (LAMP - z), x: (2 * LAMP) / (LAMP - z) });
export const FLY = [0, 1, 2, 3] as const;
export type FlyGuess = 'stay' | 'four' | 'six';
export const flyReply = (g: FlyGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז הרימו את הזבוב.', todo: 'הרימו את הזבוב לגובה $2$.',
  said: { stay: 'ניחשתם שהצל יישאר ב $3$.', four: 'ניחשתם $4$.', six: 'ניחשתם $6$.' },
  end: { stay: 'הזבוב לא זז הצידה, אבל הקרן שעוברת דרכו נעשתה שטוחה יותר ופוגעת ברצפה רחוק יותר, ב $6$.', four: 'מגובה $0$ לגובה $1$ הצל באמת זז ב $1$. אבל התוספות לא שוות: בגובה $2$ הקרן יורדת רק $1$ על כל $2$ שהיא מתקדמת, והצל ב $6$.', six: 'הקרן יורדת $1$ עד הזבוב, ונשארו לה עוד $2$ עד הרצפה. לכן היא עוברת פי $3$ מהדרך אל הזבוב.' },
});
