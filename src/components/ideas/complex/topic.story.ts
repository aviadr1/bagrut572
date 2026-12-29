/** Numbers and replies of the topic page "מספרים שיודעים להסתובב". */
import { mul, p, scale, toP, type P } from '../../../lib/plot/math';
import { talk } from './talk';

export type Act = 'flip' | 'step' | 'turn';
export const act = (a: Act, deg: number, z: P): P => (a === 'flip' ? scale(z, -1) : a === 'step' ? p(z.x - 1, z.y) : mul(z, toP({ r: 1, deg })));
export const works = (a: Act, deg: number): boolean => a === 'turn' && (deg === 90 || deg === 270);
export const twiceReply = (g: Act | '', found: boolean) => talk(g, found, {
  start: 'בחרו ניחוש, ואז בדקו אותו גם מ $2$ וגם מ $3$.',
  said: { flip: 'ניחשתם להפוך כיוון.', step: 'ניחשתם צעד שמאלה.', turn: 'ניחשתם להסתובב.' },
  go: 'בדקו אותו מכל נקודת התחלה. אם הוא לא עובד, החליפו פעולה. בסיבוב אפשר לשנות את הזווית.',
  end: {
    flip: 'היפוך אחד כבר מביא למינוס, ולכן היפוך שני מחזיר להתחלה. צריך פעולה שהיא חצי מהיפוך, והיא סיבוב של $90^\\circ$ או של $270^\\circ$.',
    step: 'מ $1$ זה באמת עובד. אבל מ $2$ מגיעים ל $0$ ולא ל $-2$. סיבוב של $90^\\circ$, או של $270^\\circ$, עובד מכל מספר.',
    turn: 'הזווית שמתאימה היא $90^\\circ$, כי פעמיים $90^\\circ$ הם חצי סיבוב. גם $270^\\circ$ עובד: ביחד יוצא סיבוב שלם ועוד חצי.',
  },
});

export const BY = [{ id: 'grow', z: p(1, 1), tex: '1+i' }, { id: 'turn', z: p(0, 1), tex: 'i' }, { id: 'shrink', z: p(0, 0.7), tex: '0.7i' }] as const;
export const LAST = 6;
/** 1, w, w^2, ... */
export const powers = (w: P, n: number): P[] => { const o = [p(1, 0)]; for (let k = 0; k < n; k++) o.push(mul(o[k]!, w)); return o; };
export type PathGuess = 'line' | 'circle' | 'spiral';
export const pathReply = (g: PathGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז כפלו שוב ושוב ב $1+i$.',
  said: { line: 'ניחשתם קו ישר.', circle: 'ניחשתם מעגל.', spiral: 'ניחשתם סיבוב שמתרחק.' }, go: 'כפלו לפחות ארבע פעמים ועקבו אחרי הזווית ואחרי המרחק.',
  end: {
    line: 'הנקודות באמת מתרחקות, אבל כל כפל גם מוסיף $45^\\circ$ לזווית. לכן אחרי ארבעה כפלים כבר נמצאים בצד השני, ב $-4$.',
    circle: 'הנקודות באמת מסתובבות, $45^\\circ$ בכל פעם. אבל כל כפל גם מגדיל את המרחק פי $1.41$. מעגל יוצא כשכופלים ב $i$, כי אז המרחק לא משתנה.',
    spiral: 'כל כפל מוסיף $45^\\circ$ לזווית ומגדיל את המרחק פי $1.41$. אותם שני מספרים חוזרים בכל צעד, ולכן יוצאת ספירלה.',
  },
});
