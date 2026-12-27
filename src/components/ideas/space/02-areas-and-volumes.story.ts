/** Numbers and replies of the page "למה דווקא שליש". */
import type { Said } from '../Story';
import { v3, type V3 } from '../../../lib/plot/math';
import { answer } from '../vectors/moment';

/** Part of the drink when a pointed cup is filled to the part k of its height. */
export const part = (k: number): number => k ** 3;
export const FILLS = [0.25, 0.5, 0.8, 1] as const;
export type CupGuess = 'half' | 'quarter' | 'eighth';
export const cupReply = (g: CupGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז מלאו את הגביע.', todo: 'מלאו עד חצי הגובה והסתכלו על העמודה שבצד.',
  said: { half: 'ניחשתם חצי.', quarter: 'ניחשתם רבע.', eighth: 'ניחשתם שמינית.' },
  end: { half: 'הגובה באמת חצי. אבל החלק המלא גם צר פי $2$ וגם רדוד פי $2$, ולכן יש בו רק $12.5\\%$ מהמשקה, שמינית.', quarter: 'זה מה שיוצא בציור השטוח: גובה ורוחב. לגביע יש גם עומק, וגם הוא קטן פי $2$. לכן $12.5\\%$, שמינית.', eighth: 'פי $2$ בגובה, פי $2$ ברוחב ופי $2$ בעומק. ביחד פי $8$, כלומר $12.5\\%$.' },
});

/** The unit cube cut from the corner V into three pyramids, each on a face that does not touch V. `out` is the way it moves apart. */
export const V: V3 = [0, 0, 1];
export const PARTS: { base: V3[]; out: V3 }[] = [
  { base: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], out: [0, 0, -1] }, { base: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], out: [1, -0.2, 0] }, { base: [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], out: [-0.6, 1, 0.35] },
];
/** Volume from the vertices, without the formula that the page explains: two tetrahedra as determinants. */
export const volume = (base: V3[]): number => { const t = (a: V3, b: V3, c: V3) => Math.abs(v3.dot(v3.sub(a, V), v3.cross(v3.sub(b, V), v3.sub(c, V)))) / 6; return t(base[0]!, base[1]!, base[2]!) + t(base[0]!, base[2]!, base[3]!); };
export type ThirdGuess = 'half' | 'third' | 'quarter';
export const thirdReply = (g: ThirdGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז פרקו את הקובייה.', todo: 'הרחיקו את החלקים עד הסוף, וספרו אותם.',
  said: { half: 'ניחשתם חצי.', third: 'ניחשתם שליש.', quarter: 'ניחשתם רבע.' },
  end: { half: 'חצי מתאים למשולש בתוך מלבן. כאן נשארו מחוץ לפירמידה עוד שתי פירמידות כמוה, ולכן היא שליש.', third: 'הקובייה התפרקה לשלוש פירמידות זהות, אחת לכל פאה שלא נוגעת בקודקוד.', quarter: 'ליד הפירמידה הצבועה יש רק עוד שתיים כמוה, לא שלוש. לכל פאה שלא נוגעת בקודקוד יש אחת, ולכן היא שליש.' },
});

/** A pyramid 4 x 4 x 6 as a pile of n square cards, each as wide as the pyramid at its middle. */
export const SIDE = 4; export const TALL = 6; export const TRUE = (SIDE * SIDE * TALL) / 3;
export const card = (n: number, i: number): number => SIDE * (1 - (i + 0.5) / n);
export const pile = (n: number): number => Array.from({ length: n }, (_, i) => (card(n, i) ** 2 * TALL) / n).reduce((a, b) => a + b, 0);
export const COUNTS = [6, 12, 40] as const;
/** Length of the left side of the pile in the drawing, when the top is pushed by `push`. */
export const leftSide = (push: number): number => Math.hypot(TALL, SIDE / 2 + push);
export type PushGuess = 'up' | 'same' | 'down';
export const pushReply = (g: PushGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז דחפו את הערמה.', todo: 'דחפו את הערמה עד הסוף, ועקבו אחרי הנפח.',
  said: { up: 'ניחשתם שהנפח יגדל.', same: 'ניחשתם שהנפח לא ישתנה.', down: 'ניחשתם שהנפח יקטן.' },
  end: { up: 'הצלע השמאלית באמת התארכה, אבל לא נוספו קלפים ואף קלף לא גדל. אותם קלפים, אותו נפח.', same: 'אף קלף לא נוסף ולא השתנה. כל קלף רק החליק הצידה, והגובה נשאר $6$.', down: 'הגוף נראה מעוך, אבל הגובה נשאר $6$ וכל הקלפים עדיין שם, באותו גודל. לכן הנפח לא השתנה.' },
});
