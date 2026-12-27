/** Numbers and replies of the opener "לראות מה שאי אפשר לצייר". */
import type { Said } from '../Story';
import { project, rad, v3, type V3 } from '../../../lib/plot/math';
import { answer } from '../vectors/moment';

export const CUBE: V3[] = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
/** Faces of the cube. Number 2 is the lower-left square of the first drawing, number 4 the upper-right one. */
export const FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
/** The drawing as [right, away from the viewer, up]. The second body has every depth reversed, so the first drawing is the same. */
export function body(second: boolean, turn: number): V3[] {
  const s = Math.sin(rad(-turn)); const c = Math.cos(rad(turn));
  return CUBE.map((v) => { const q = project(v, 16, 22, 1e9); const d = second ? -q.d : q.d; return [q.x * c - d * s, q.x * s + d * c, q.y]; });
}
export type FaceGuess = 'low' | 'high' | 'unknown';
export const faceReply = (g: FaceGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז סובבו את שני הגופים.', todo: 'סובבו לפחות $20^\\circ$ והשוו בין שני הגופים.',
  said: { low: 'ניחשתם את התחתון.', high: 'ניחשתם את העליון.', unknown: 'ניחשתם שאי אפשר לדעת.' },
  end: { low: 'בגוף הראשון הריבוע התחתון באמת קרוב יותר. אבל בגוף השני הקרוב הוא העליון, ושניהם התחילו מאותו ציור בדיוק.', high: 'בגוף השני הריבוע העליון באמת קרוב יותר. אבל בגוף הראשון הקרוב הוא התחתון, ושניהם התחילו מאותו ציור בדיוק.', unknown: 'שני גופים שונים התחילו מאותו ציור. בראשון קרוב הריבוע התחתון, ובשני העליון.' },
});

export const BOX: [number, number, number] = [4, 3, 4]; export const PITCH = 20;
/** Angle in the drawing at C between the diagonal of the base CA and the height CC'. In the box it is 90. */
export function onPaper(yaw: number, pitch = PITCH): number {
  const a = project([-BOX[0], -BOX[1], 0], yaw, pitch, 1e9); const h = project([0, 0, 1], yaw, pitch, 1e9);
  return (Math.acos((a.x * h.x + a.y * h.y) / (Math.hypot(a.x, a.y) * Math.hypot(h.x, h.y))) * 180) / Math.PI;
}
export const inBox = (): number => (Math.acos(v3.dot([-BOX[0], -BOX[1], 0], [0, 0, 1]) / Math.hypot(BOX[0], BOX[1])) * 180) / Math.PI;
export type RightGuess = 'same' | 'right' | 'unknown';
export const rightReply = (g: RightGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז סובבו את התיבה.', todo: 'סובבו את התיבה הרבה לשני הצדדים, ועקבו אחרי שני המספרים.',
  said: { same: 'ניחשתם שכמו בציור.', right: 'ניחשתם $90^\\circ$.', unknown: 'ניחשתם שאי אפשר לדעת.' },
  end: { same: 'הזווית בציור השתנתה עם כל סיבוב, והתיבה לא השתנתה. לכן הציור לא יכול להיות התשובה. בתיבה הזווית היא $90^\\circ$.', right: 'המקצוע מאונך לבסיס, ולכן הוא מאונך לכל ישר בבסיס, גם לאלכסון. הציור לא קובע.', unknown: 'מהציור באמת אי אפשר, הוא משתנה עם כל סיבוב. אבל יודעים שזו תיבה: המקצוע מאונך לבסיס, ולכן גם לאלכסון שלו. הזווית $90^\\circ$.' },
});
