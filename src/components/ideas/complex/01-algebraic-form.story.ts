/** Numbers and replies of the page "כלל אחד חדש, וכל השאר נשאר". */
import { mul, p, type P } from '../../../lib/plot/math';
import { talk } from './talk';

/** All ways to write n as a sum of two squares, x <= y. */
export const ways = (n: number): [number, number][] => { const o: [number, number][] = []; for (let x = 0; 2 * x * x <= n; x++) { const y = Math.round(Math.sqrt(n - x * x)); if (x * x + y * y === n) o.push([x, y]); } return o; };
export const FIRST = [5, 10] as const; export const SECOND = [13, 17] as const;
export const PRODUCTS = FIRST.flatMap((a) => SECOND.map((b) => ({ a, b, n: a * b })));
export type AlwaysGuess = 'never' | 'some' | 'always';
export const alwaysReply = (g: AlwaysGuess | '', all: boolean) => talk(g, all, {
  start: 'בחרו ניחוש, ואז נסו את כל ארבע המכפלות.',
  said: { never: 'ניחשתם שזה מקרה נדיר.', some: 'ניחשתם שזה תלוי במספרים.', always: 'ניחשתם שזה קורה תמיד.' }, go: 'עברו על כל ארבע המכפלות.',
  end: {
    never: 'אבל זה קרה בכל ארבע המכפלות, ובכל אחת בשתי דרכים. קשה לקרוא לזה מקרה.',
    some: 'זה ניחוש זהיר, אבל בכל ארבע המכפלות זה קרה, ובשתי דרכים. נראה שיש סיבה שלא תלויה במספרים.',
    always: 'בכל ארבע המכפלות זה קרה, ובשתי דרכים. ארבע דוגמאות אינן הוכחה, ולכן נחפש את הסיבה.',
  },
});

/** (2+i) times 3+2i or 3-2i, tile by tile: real part of each tile, or its coefficient of i. */
export const Z = p(2, 1); export const W: Record<'plus' | 'minus', P> = { plus: p(3, 2), minus: p(3, -2) };
export const tiles = (w: P) => [{ re: Z.x * w.x, im: 0 }, { re: 0, im: Z.x * w.y }, { re: 0, im: Z.y * w.x }, { re: -Z.y * w.y, im: 0 }];
export type TileGuess = 'plus' | 'i' | 'minus';
export const tileReply = (g: TileGuess | '', open: boolean) => talk(g, open, {
  start: 'בחרו ניחוש, ואז פתחו משבצת אחר משבצת.',
  said: { plus: 'ניחשתם $2$.', i: 'ניחשתם $2i$.', minus: 'ניחשתם $-2$.' }, go: 'פתחו את כל ארבע המשבצות.',
  end: {
    plus: 'הגודל נכון. אבל $i\\cdot2i=2i^2$, ובמקום $i^2$ כותבים $-1$. לכן המשבצת שווה $-2$.',
    i: 'ל־$i$ אחד זה היה נכון. כאן שני הגורמים מכילים $i$, ולכן מקבלים $2i^2$, שהוא $-2$. המשבצת עברה לחלק הממשי.',
    minus: 'זה מה שיצא: $i\\cdot2i=2i^2=-2$. זו המשבצת היחידה שבה השתמשנו בכלל החדש, והיא עברה לחלק הממשי.',
  },
});

export const timesZ = (w: P): P => mul(Z, w);
export const isHit = (w: P): boolean => (w.x !== 0 || w.y !== 0) && timesZ(w).y === 0;
export type RealGuess = 'same' | 'conj' | 'i';
export const realReply = (g: RealGuess | '', found: boolean) => talk(g, found, {
  start: 'בחרו ניחוש, ואז גררו את $w$ עד שהמכפלה תנחת על הציר הממשי.',
  said: { same: 'ניחשתם $2+i$.', conj: 'ניחשתם $2-i$.', i: 'ניחשתם $i$.' }, go: 'שימו את $w$ במקום שבחרתם, וחפשו מכפלה שנמצאת על הציר הממשי.',
  end: {
    same: 'המכפלה שם היא $3+4i$, כי שתי משבצות ה־$i$ שוות ולא מתבטלות. כדי שיתבטלו צריך סימן הפוך: $2-i$ נותן $5$.',
    conj: 'המכפלה היא $5$. משבצת אחת נתנה $2i$ והשנייה $-2i$, ולכן החלק המדומה התבטל.',
    i: 'המכפלה שם היא $-1+2i$. ה־$i$ עבר מהחלק האחד לשני, ולא נעלם. $2-i$ מבטל אותו, ונותן $5$.',
  },
});
