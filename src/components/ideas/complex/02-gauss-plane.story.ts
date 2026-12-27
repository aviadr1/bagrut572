/** Numbers and replies of the page "הנקודה היא מספר". */
import { lerp, mul, p, sub, type P } from '../../../lib/plot/math';
import { talk } from './talk';

export type Quad = [P, P, P, P];
export type Kind = 'convex' | 'dent' | 'cross';
const turn = (a: P, b: P, c: P) => (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x);
const cuts = (a: P, b: P, c: P, d: P) => turn(a, b, c) * turn(a, b, d) < 0 && turn(c, d, a) * turn(c, d, b) < 0;
/** 'flat' when three vertices are on one line. */
export function kindOf([a, b, c, d]: Quad): Kind | 'flat' {
  if (cuts(a, b, c, d) || cuts(b, c, d, a)) return 'cross';
  const t = [turn(a, b, c), turn(b, c, d), turn(c, d, a), turn(d, a, b)]; if (t.some((v) => v === 0)) return 'flat';
  return t.every((v) => v > 0) || t.every((v) => v < 0) ? 'convex' : 'dent';
}
export const SHAPES: Record<Kind, { name: string; q: Quad }> = {
  convex: { name: 'רגיל', q: [p(1, 2), p(5, 1), p(6, 4), p(2, 6)] }, dent: { name: 'נכנס פנימה', q: [p(1, 1), p(7, 2), p(4, 3), p(3, 7)] }, cross: { name: 'חוצה את עצמו', q: [p(1, 1), p(7, 6), p(7, 1), p(1, 5)] },
};
export const mids = (q: Quad): P[] => q.map((v, i) => lerp(v, q[(i + 1) % 4]!, 0.5));
/** The two opposite sides of the midpoint figure as numbers: from the middle of ab to the middle of bc, and from the middle of da to the middle of cd. */
export const sides = (q: Quad): [P, P] => { const m = mids(q); return [sub(m[1]!, m[0]!), sub(m[2]!, m[3]!)]; };

export type ShapeGuess = 'always' | 'convex' | 'any';
export const shapeReply = (g: ShapeGuess | '', all: boolean) => talk(g, all, {
  start: 'בחרו ניחוש, ואז נסו את שלושת סוגי המרובעים וגררו קודקודים.',
  said: { always: 'ניחשתם שתמיד תצא מקבילית.', convex: 'ניחשתם שזה תלוי במרובע.', any: 'ניחשתם צורה אחרת בכל פעם.' }, go: 'נסו גם מרובע שנכנס פנימה ומרובע שחוצה את עצמו.',
  end: {
    always: 'כך קרה בשלושת הסוגים. בכל פעם שתי הצלעות הנגדיות היו אותו מספר, כלומר אותו אורך ואותו כיוון.',
    convex: 'במרובע מוזר היה סביר שזה יישבר, אבל גם שם שתי הצלעות הנגדיות יצאו אותו מספר. לכן גם שם זו מקבילית.',
    any: 'הגודל והזוויות באמת משתנים. מה שלא משתנה הוא ששתי הצלעות הנגדיות הן אותו מספר, ולכן זו תמיד מקבילית.',
  },
});
export type SideGuess = 'long' | 'turn' | 'same';
export const sideReply = (g: SideGuess | '', moved: boolean) => talk(g, moved, {
  start: 'בחרו ניחוש, ואז גררו את $b$ רחוק.',
  said: { long: 'ניחשתם שהחץ יתארך או יתקצר.', turn: 'ניחשתם שהחץ יסתובב.', same: 'ניחשתם שהחץ לא ישתנה.' }, go: 'גררו את $b$ למקום רחוק ובדקו.',
  end: {
    long: 'שני הקצוות שלו באמת זזים, אבל שניהם באותו צעד. לכן האורך נשאר, והחץ הוא עדיין $2.5+i$.',
    turn: 'סיבוב היה קורה אילו קצה אחד זז יותר מהשני. כאן שניהם זזים באותו צעד, ולכן החץ הוא עדיין $2.5+i$.',
    same: 'הוא נשאר $2.5+i$. כל קצה הוא אמצע של צלע שמתחילה ב־$b$, ולכן כל קצה זז בדיוק חצי ממה ש־$b$ זז.',
  },
});

export const timesI = (z: P, n: number): P => { let q = z; for (let k = 0; k < n; k++) q = mul(q, p(0, 1)); return p(q.x || 0, q.y || 0); };
export type TurnGuess = 'swap' | 'quarter' | 'half';
export const turnReply = (g: TurnGuess | '', moved: boolean) => talk(g, moved, {
  start: 'בחרו ניחוש, ואז כפלו ב־$i$.',
  said: { swap: 'ניחשתם $(1,3)$.', quarter: 'ניחשתם $(-1,3)$.', half: 'ניחשתם $(-3,-1)$.' }, go: 'לחצו על הכפתור ובדקו.',
  end: {
    swap: 'שני המספרים באמת התחלפו. אבל $i\\cdot i=-1$, ולכן החלק הממשי החדש הוא $-1$: הנקודה $(-1,3)$. בלי המינוס זה היה שיקוף ולא סיבוב.',
    quarter: 'וזה מה שיצא: $i(3+i)=3i+i^2=-1+3i$. החץ הסתובב רבע סיבוב, והאורך לא השתנה.',
    half: 'לשם מגיעים אחרי שני כפלים ב־$i$, כי $i^2=-1$. כפל אחד הוא רק חצי מהדרך: $(-1,3)$.',
  },
});
