/** Numbers and replies of the page "כמה שני חצים מסכימים". */
import type { Said } from '../Story';
import { rad, v3, type V3 } from '../../../lib/plot/math';
import { answer } from './moment';

export const BEAM = 10;
/** Length in cm of the spot of a beam 10 cm wide, when the angle between ray and sheet is `deg`. */
export const spot = (deg: number): number => BEAM / Math.sin(rad(deg));
/** Light on each cm, in percent of a sheet that faces the lamp. */
export const light = (deg: number): number => 100 * Math.sin(rad(deg));
export const TILTS = [90, 60, 45, 30] as const;
export type LampGuess = 'a60' | 'a45' | 'a30';
export const lampReply = (g: LampGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז הטו את הדף.', todo: 'הטו את הדף עד שאורך הכתם $20$ ס״מ.',
  said: { a60: 'ניחשתם $60^\\circ$.', a45: 'ניחשתם $45^\\circ$.', a30: 'ניחשתם $30^\\circ$.' },
  end: { a60: 'שם הכתם רק $11.5$ ס״מ. בתחילת ההטיה כמעט לא קורה כלום. ההכפלה מגיעה ב $30^\\circ$.', a45: 'זה חצי מהדרך בין ניצב לשטוח, אבל שם הכתם $14.1$ ס״מ. ההכפלה מגיעה ב $30^\\circ$.', a30: 'שם הכתם $20$ ס״מ, וכל סנטימטר מקבל חצי מהאור.' },
});

/** v = (3,0) stays, the head of u slides on the line x = 2. */
export const slide = (y: number): { len: number; deg: number; dot: number } => ({ len: Math.hypot(2, y), deg: (Math.atan2(y, 2) * 180) / Math.PI, dot: 6 });
export const HEIGHTS = [0, 1, 2, 4] as const;
export type SlideGuess = 'up' | 'same' | 'down';
export const slideReply = (g: SlideGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז גררו את הקצה של $\\underline u$ למעלה.', todo: 'גררו את הקצה של $\\underline u$ עד לגובה $4$.',
  said: { up: 'ניחשתם שהמכפלה תגדל.', same: 'ניחשתם שהמכפלה לא תשתנה.', down: 'ניחשתם שהמכפלה תקטן.' },
  end: { up: '$\\underline u$ באמת מתארך, אבל הוא גם פונה הצידה. הצל שלו על $\\underline v$ נשאר באורך $2$, והמכפלה נשארת $6$.', same: 'הצל של $\\underline u$ על $\\underline v$ נשאר באורך $2$, ולכן המכפלה נשארת $6$. תזוזה מאונכת ל $\\underline v$ לא מוסיפה דבר.', down: 'הזווית באמת גדלה והקוסינוס קטן, אבל $\\underline u$ מתארך בדיוק באותה מידה. הצל נשאר $2$, והמכפלה $6$.' },
});

export const NOA: V3 = [2, 1, -2];
export const FRIENDS = { maya: { name: 'מאיה', v: [-1, 0, 2] as V3 }, itai: { name: 'איתי', v: [1, 1, -1] as V3 }, rona: { name: 'רונה', v: [2, 1, 0] as V3 } };
export type Friend = keyof typeof FRIENDS;
export const likeness = (f: Friend): { dot: number; cos: number } => { const v = FRIENDS[f].v; const dot = v3.dot(NOA, v); return { dot, cos: dot / (v3.len(NOA) * v3.len(v)) }; };
export type TasteGuess = 'itai' | 'rona' | 'tie';
export const tasteReply = (g: TasteGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז השוו את נועה לכל אחד.', todo: 'בדקו גם את איתי וגם את רונה.',
  said: { itai: 'ניחשתם איתי.', rona: 'ניחשתם רונה.', tie: 'ניחשתם ששניהם באותה מידה.' },
  end: { itai: 'הקוסינוס שלו $0.96$, ושל רונה $0.75$. איתי מאופק, אבל הוא נוטה לאותו צד כמו נועה בכל הסרטים.', rona: 'היא באמת נתנה שני ציונים זהים לשל נועה. אבל בסרט השלישי, שנועה סבלה בו, רונה אדישה. הקוסינוס שלה $0.75$, ושל איתי $0.96$.', tie: 'המכפלה באמת שווה, $5$ לשניהם. אבל החץ של רונה ארוך יותר, ולכן אותו $5$ מעיד על פחות הסכמה: קוסינוס $0.75$ מול $0.96$ של איתי.' },
});
