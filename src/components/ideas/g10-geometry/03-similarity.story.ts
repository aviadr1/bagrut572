/** Numbers and replies of the page "דף שנשאר עצמו". */
import { answer } from '../answer';
import type { Said } from '../Story';

/** Long side divided by short side after folding a sheet of ratio r in half, across its long side. */
export const folded = (r: number): number => (r <= 2 ? 2 / r : r / 2);
/** The slider moves in hundredths, and its stop at 1.41 is the exact root of 2. */
export const stop = (v: number): number => { const x = Math.round(v * 100) / 100; return x === 1.41 ? Math.SQRT2 : x; };
export const keeps = (r: number): boolean => Math.abs(folded(r) - r) < 1e-9;
export type FoldGuess = 'any' | 'half' | 'one';
export const FOLDS = ['any', 'half', 'one'] as const;
export const foldReply = (g: FoldGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז שנו את הדף.', go: 'שנו את אורך הדף עד ששני היחסים יהיו שווים.',
  options: {
    any: ['ניחשתם שכל דף שומר על צורתו.', 'רק אחד הצליח. בדפים קצרים יותר החצי יוצא מאורך מדי, ובארוכים יותר הוא יוצא מרובע מדי.'],
    half: ['ניחשתם דף שארוך פי 2 מרוחבו.', 'מקפלים אותו ומקבלים ריבוע, צורה אחרת לגמרי. הדף ששומר על הצורה ארוך פי 1.41 בערך.'],
    one: ['ניחשתם שיש צורה אחת מתאימה.', 'נכון, ומצאתם אותה: האורך גדול מהרוחב פי 1.41 בערך. בכל אורך אחר הקיפול משנה את הצורה.'],
  },
});

/** Millimetres. */
export const A4 = { w: 210, h: 297 }, A3 = { w: 297, h: 420 };
export const fits = (pct: number): boolean => (A4.w * pct) / 100 <= A3.w && (A4.h * pct) / 100 <= A3.h;
export const BEST = 141;
export type ZoomGuess = 'z200' | 'z150' | 'z141';
export const ZOOMS = ['z200', 'z150', 'z141'] as const;
export const zoomReply = (g: ZoomGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הגדילו את הדף.', go: 'חפשו את ההגדלה הגדולה ביותר שעדיין נכנסת לדף הכפול.',
  options: {
    z200: ['ניחשתם 200 אחוזים, כי השטח כפול.', 'בהגדלה של 200 אחוזים גם הרוחב וגם הגובה מכפילים את עצמם, והשטח גדל פי 4. מספיקים 141 אחוזים.'],
    z150: ['ניחשתם 150 אחוזים.', 'קרוב, אבל כבר גולש מהדף: השטח גדל פי 2.25. ההגדלה המתאימה היא 141 אחוזים, כי 1.41 בריבוע הוא בערך 2.'],
    z141: ['ניחשתם 141 אחוזים.', 'כך יצא. גם הרוחב וגם הגובה גדלים פי 1.41, ולכן השטח גדל בערך פי 2, בדיוק מה שיש בדף הכפול.'],
  },
});
