/** Numbers and replies of the opener of the topic: filling vessels. No React. */
import { answer, type Said } from '../answer';

export type Vessel = 'glass' | 'bowl' | 'flask';
/** Every vessel is 10 high and takes 10 minutes. Radius at height h: r0 + s h. */
export const VESSELS: Record<Vessel, { r0: number; s: number; name: string }> = { glass: { r0: 2, s: 0, name: 'ישר' }, bowl: { r0: 0.5, s: 0.35, name: 'נפתח למעלה' }, flask: { r0: 4, s: -0.35, name: 'נסגר למעלה' } };
export const radius = (v: Vessel, h: number): number => VESSELS[v].r0 + VESSELS[v].s * h;
const volume = (v: Vessel, h: number) => { const { r0, s } = VESSELS[v]; return s === 0 ? r0 * r0 * h : (radius(v, h) ** 3 - r0 ** 3) / (3 * s); };
/** Height of the water after t of the 10 minutes, water running at a steady rate. */
export const height = (v: Vessel, t: number): number => { const { r0, s } = VESSELS[v]; const w = (volume(v, 10) * t) / 10; return s === 0 ? w / (r0 * r0) : (Math.cbrt(r0 ** 3 + 3 * s * w) - r0) / s; };
export type FillGuess = 'line' | 'slows' | 'speeds';
export const FILL_GUESSES: FillGuess[] = ['line', 'slows', 'speeds'];
export const fillReply = (g: FillGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז מלאו את הכלי.', go: 'מלאו את הכלי שנפתח למעלה עד הסוף.',
  options: {
    line: ['ניחשתם ישר.', 'המים אמנם זורמים בקצב קבוע, אבל למעלה הכלי רחב יותר, ואותה כמות מים מעלה את הגובה פחות. ישר מקבלים רק בכלי הישר.'],
    slows: ['ניחשתם גרף תלול שהולך ונרגע.', 'כך יצא: למטה הכלי צר והמים עולים מהר, ולמעלה הוא רחב והם עולים לאט.'],
    speeds: ['ניחשתם גרף מתון שנעשה תלול.', 'זה הגרף של הכלי ההפוך, שנסגר למעלה. בכלי שנפתח, השכבות העליונות רחבות ולוקח זמן למלא אותן.'],
  },
});
