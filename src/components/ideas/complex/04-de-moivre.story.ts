/** Numbers and replies of the page "למה הזוויות מתחברות". */
import { argDeg, mul, p, type P } from '../../../lib/plot/math';
import { talk } from './talk';

export const SQUARE: P[] = [p(0, 0), p(1, 0), p(1, 1), p(0, 1)];
export type SquareGuess = 'rect' | 'skew' | 'square';
export const squareReply = (g: SquareGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז גררו את $w$ אל $1+2i$.',
  said: { rect: 'ניחשתם מלבן.', skew: 'ניחשתם מקבילית נטויה.', square: 'ניחשתם ריבוע.' }, go: 'הביאו את $w$ אל $1+2i$ ובדקו את הצלעות ואת הזווית.',
  end: {
    rect: 'ה־$1$ וה־$2$ אינם מתיחות נפרדות לרוחב ולגובה. שתי הצלעות נכפלו באותו מספר, ולכן שתיהן באורך $2.24$, ויצא ריבוע.',
    skew: 'נטייה באמת יש, אבל שתי הצלעות נטו באותה זווית. לכן הזווית ביניהן נשארה $90^\\circ$, ויצא ריבוע.',
    square: 'שתי הצלעות הסתובבו ב־$63.4^\\circ$ ונמתחו פי $2.24$. הזווית ביניהן נשארה $90^\\circ$, והריבוע נשאר ריבוע.',
  },
});

export const STEP = 36; export const RADII = [1, 1.1, 0.9] as const;
/** 'neg' or 'pos' when the n-th power is on the real axis. */
export const onAxis = (n: number): 'neg' | 'pos' | '' => (n === 0 || (n * STEP) % 180 ? '' : (n * STEP) % 360 ? 'neg' : 'pos');
export type FirstGuess = 'five' | 'ten' | 'depends';
export const firstReply = (g: FirstGuess | '', done: boolean) => talk(g, done, {
  start: 'בחרו ניחוש, ואז כפלו שוב ושוב.',
  said: { five: 'ניחשתם $z^5$.', ten: 'ניחשתם $z^{10}$.', depends: 'ניחשתם שזה תלוי ב־$r$.' }, go: 'כפלו עד שנוחתים על הציר הממשי, ואז נסו גם $r$ אחר.',
  end: {
    five: 'אחרי חמש פעמים הזווית היא $5\\cdot36^\\circ=180^\\circ$, וזה הציר הממשי. כך יצא בכל $r$ שניסיתם.',
    ten: 'ב־$z^{10}$ משלימים $360^\\circ$, וזה באמת על הציר. אבל כבר ב־$z^5$ הגענו ל־$180^\\circ$, וגם מספר שלילי הוא ממשי.',
    depends: 'המרחק $r$ קובע כמה רחוק נוחתים, ולא באיזה כיוון. בכל $r$ הזווית אחרי חמישה כפלים היא $180^\\circ$, ולכן $z^5$ ממשי.',
  },
});

export const COUNTS = [4, 10, 40, 100] as const;
/** Steps of length pi/n, each at a right angle to the arrow: multiply by 1 + i pi/n. */
export const sideWalk = (n: number): P[] => { const o = [p(1, 0)]; for (let k = 0; k < n; k++) o.push(mul(o[k]!, p(1, Math.PI / n))); return o; };
/** Where the walk ends: distance and angle in degrees. */
export const sideEnd = (n: number): { r: number; deg: number } => { const e = sideWalk(n)[n]!; return { r: Math.hypot(e.x, e.y), deg: argDeg(e)! }; };
export type WalkGuess = 'far' | 'minus' | 'back';
export const sideReply = (g: WalkGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז הגדילו את מספר הצעדים עד $100$.',
  said: { far: 'ניחשתם שנתרחק.', minus: 'ניחשתם שנגיע קרוב ל־$-1$.', back: 'ניחשתם שנחזור ל־$1$.' }, go: 'חלקו את אותה דרך ל־$100$ צעדים.',
  end: {
    far: 'בארבעה צעדים זה נכון: מגיעים למרחק $2.61$. אבל כל צעד קצר יותר סוטה פחות מהמעגל, וב־$100$ צעדים המרחק הוא $1.05$.',
    minus: 'ב־$100$ צעדים המרחק הוא $1.05$ והזווית $179.9^\\circ$. צעד הצידה מסובב ובקושי מרחיק, ואורך הדרך הוא בדיוק חצי מעגל.',
    back: 'חזרה ל־$1$ היא מעגל שלם, דרך באורך $2\\pi$. כאן אורך הדרך הוא $\\pi$, חצי מעגל, ולכן מגיעים קרוב ל־$-1$.',
  },
});
