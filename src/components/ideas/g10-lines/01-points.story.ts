/** Numbers and replies of the page "המונית והציפור". */
import { type P } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

export const taxi = (x: number, y: number): number => Math.abs(x) + Math.abs(y);
export const bird = (x: number, y: number): number => Math.hypot(x, y);
export const ratio = (x: number, y: number): number => taxi(x, y) / bird(x, y);
export const STOPS = [{ x: 6, y: 0 }, { x: 5, y: 1 }, { x: 4, y: 3 }, { x: 5, y: 5 }] as const;
export type TaxiGuess = 'small' | 'two' | 'none';
export const taxiReply = (g: TaxiGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז גררו את היעד לכל המקומות שבטבלה.', go: 'גררו את היעד למקומות שבטבלה, ושימו לב לעמודה האחרונה.',
  options: {
    small: ['ניחשתם שהיחס לא יעבור $1.5$.', 'כך יצא: הגרוע ביותר הוא $1.41$, כשהולכים אותו דבר לשני הכיוונים. אפשר להתרחק כמה שרוצים, והיחס לא יעלה.'],
    two: ['ניחשתם שהיחס יכול להגיע עד $2$.', 'נראה הגיוני, כי המונית נוסעת שתי צלעות. אבל האלכסון ארוך מכל צלע, ולכן היחס נעצר ב־$1.41$.'],
    none: ['ניחשתם שאין ליחס גבול.', 'ההפרש בקילומטרים באמת גדל בלי גבול ככל שמתרחקים. היחס לא: הוא תלוי רק בכיוון, והגרוע ביותר הוא $1.41$.'],
  },
});

/** Corners of the first quadrilateral, and the middles of its sides in order AB, BC, CD, DA. */
export const START: P[] = [{ x: -5, y: -2 }, { x: 3, y: -4 }, { x: 5, y: 2 }, { x: -1, y: 4 }];
export const middles = (v: P[]): P[] => v.map((a, i) => { const b = v[(i + 1) % 4]!; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; });
export const way = (a: P, b: P): string => {
  const dx = b.x - a.x, dy = b.y - a.y; const side = dx === 0 ? '' : `$${Math.abs(dx)}$ ${dx > 0 ? 'ימינה' : 'שמאלה'}`; const up = dy === 0 ? '' : `$${Math.abs(dy)}$ ${dy > 0 ? 'למעלה' : 'למטה'}`;
  return [side, up].filter(Boolean).join(' ו־') || 'אין צעד';
};
export type MiddleGuess = 'any' | 'para' | 'rect';
export const middleReply = (g: MiddleGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז גררו קודקודים.', go: 'גררו לפחות שני קודקודים, רחוק ככל שתרצו.',
  options: {
    any: ['ניחשתם מרובע כלשהו.', 'הגיוני, כי הקודקודים היו כלשהם. ובכל זאת שתי צלעות נגדיות של המרובע הפנימי הן תמיד אותו צעד. לכן הוא מקבילית.'],
    para: ['ניחשתם מקבילית.', 'כך יוצא בכל פעם. שתי צלעות נגדיות של המרובע הפנימי הן אותו צעד, לכל מקום שתגררו.'],
    rect: ['ניחשתם מלבן.', 'לפעמים זה קורה, אבל לא תמיד. מה שנשמר הוא רק שצלעות נגדיות הן אותו צעד, וזו מקבילית.'],
  },
});
