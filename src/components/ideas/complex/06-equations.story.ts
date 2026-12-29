/** Numbers and replies of the page "לאן הלכו הפתרונות". */
import { add, conj, mul, p, type P } from '../../../lib/plot/math';
import { talk } from './talk';

/** Solutions of (x-2)^2 + h = 0. */
export const solve = (h: number): [P, P] => { const s = Math.sqrt(Math.abs(h)); return h <= 0 ? [p(2 + s, 0), p(2 - s, 0)] : [p(2, s), p(2, -s)]; };
export const HEIGHTS = [-4, -1, 0, 4, 9] as const;
export type LiftGuess = 'gone' | 'stuck' | 'leave';
export const liftReply = (g: LiftGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז הרימו את הפרבולה עד $h=9$.',
  said: { gone: 'ניחשתם שהם ייעלמו.', stuck: 'ניחשתם שהם יישארו ב $2$.', leave: 'ניחשתם שהם ייצאו מהציר.' }, go: 'הרימו את הפרבולה עד $h=9$ ועקבו אחרי שתי הנקודות.',
  end: {
    gone: 'מהציר הם באמת נעלמו. אבל במישור הם ממשיכים לזוז, אחד למעלה ואחד למטה, וב $h=9$ הם $2\\pm3i$.',
    stuck: 'שם הם נפגשים ב $h=0$, אבל לא נשארים. אחרי המפגש הם נפרדים שוב, הפעם למעלה ולמטה, וב $h=9$ הם $2\\pm3i$.',
    leave: 'הם נפגשו ב $2$, ואז פנו למעלה ולמטה. ב $h=9$ הם $2\\pm3i$, במרחק $3$ מהמרכז, כמו נקודות החיתוך של הפרבולה ההפוכה.',
  },
});

/** Two polynomials z^2+bz+c, with the radii at which the loop meets the origin. */
export const POLYS = [{ id: 'one', tex: 'z^2-z+1', b: -1, c: 1, hits: [1] }, { id: 'two', tex: 'z^2+z-0.75', b: 1, c: -0.75, hits: [0.5, 1.5] }] as const;
export type Poly2 = (typeof POLYS)[number];
export const value = (f: Pick<Poly2, 'b' | 'c'>, z: P): P => { const s = mul(z, z); return p(s.x + f.b * z.x + f.c, s.y + f.b * z.y); };
export const loop = (f: Pick<Poly2, 'b' | 'c'>, R: number, n = 240): P[] => Array.from({ length: n }, (_, k) => value(f, p(R * Math.cos((2 * Math.PI * k) / n), R * Math.sin((2 * Math.PI * k) / n))));
export const touches = (f: Poly2, R: number): boolean => f.hits.some((h) => Math.abs(h - R) < 1e-6);
/** Times the loop goes round the origin, counted from the turning of its angle. */
export function winding(pts: P[]): number { let t = 0; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]!; t += Math.atan2(a.x * b.y - a.y * b.x, a.x * b.x + a.y * b.y); }); return Math.round(t / (2 * Math.PI)) || 0; }
export type LoopGuess = 'must' | 'slip' | 'depends';
export const loopReply = (g: LoopGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז הקטינו את $R$ לאט.',
  said: { must: 'ניחשתם שהחוט חייב לעבור דרך העמוד.', slip: 'ניחשתם שאפשר בלי לגעת בעמוד.', depends: 'ניחשתם שזה תלוי במשוואה.' }, go: 'הקטינו את $R$ מ $1.8$ עד $0.2$, בשתי המשוואות.',
  end: {
    must: 'כך קרה בשתי המשוואות. מספר ההקפות ירד מ $2$ ל $0$, ובכל פעם שהוא ירד החוט עבר דרך העמוד.',
    slip: 'בשתי המשוואות מספר ההקפות ירד רק ברגע שהחוט עבר דרך העמוד. חוט סגור שמקיף עמוד לא יוצא ממנו מהצד.',
    depends: 'המשוואה קובעת מתי זה קורה: פעם ב $R=1$, ופעם ב $1.5$ וב $0.5$. אבל זה קורה בשתיהן, כי בסוף אין הקפות.',
  },
});

export const FIRST = p(2, 3);
export const sumOf = (w: P): P => add(FIRST, w); export const prodOf = (w: P): P => mul(FIRST, w);
export const isPair = (w: P): boolean => w.x === conj(FIRST).x && w.y === conj(FIRST).y;
export type PairGuess = 'any' | 'mirror' | 'minus';
export const pairReply = (g: PairGuess | '', found: boolean) => talk(g, found, {
  start: 'בחרו ניחוש, ואז גררו את $z_2$ עד ששני המספרים בטבלה ממשיים.',
  said: { any: 'ניחשתם שכל מקום מתאים.', mirror: 'ניחשתם $2-3i$.', minus: 'ניחשתם $-2-3i$.' }, go: 'חפשו מקום שבו גם הסכום וגם המכפלה ממשיים.',
  end: {
    any: 'ברוב המקומות נשאר $i$ בסכום או במכפלה. רק ב $2-3i$ שניהם ממשיים: $4$ ו $13$.',
    mirror: 'שם הסכום הוא $4$ והמכפלה $13$. בסכום $3i$ ו $-3i$ מתבטלים, ובמכפלה מתקבל $2^2+3^2$.',
    minus: 'שם הסכום באמת ממשי, $0$. אבל המכפלה היא $5-12i$. כדי ששניהם יהיו ממשיים צריך $2-3i$.',
  },
});
