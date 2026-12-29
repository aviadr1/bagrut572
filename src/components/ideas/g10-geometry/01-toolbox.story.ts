/** Numbers and replies of the page "מלבן בלי מד זווית". */
import { p, rad, type P } from '../../../lib/plot/math';
import { answer } from '../answer';
import type { Said } from '../Story';
import activity from '../../../data/moments/g10-geometry/CrossedSticks.json' with { type: 'json' };

/** A frame of four hinged bars, 4 by 3. t is the angle at A, in degrees. */
export const W = 4, H = 3;
export const frame = (t: number): [P, P, P, P] => { const d = p(H * Math.cos(rad(t)), H * Math.sin(rad(t))); return [p(0, 0), p(W, 0), p(W + d.x, d.y), d]; };
export const diagonals = (t: number): [number, number] => { const [a, b, c, d] = frame(t); return [Math.hypot(c.x - a.x, c.y - a.y), Math.hypot(d.x - b.x, d.y - b.y)]; };
export type FrameGuess = 'both' | 'swap' | 'same';
export const FRAME = ['both', 'swap', 'same'] as const;
export const frameReply = (g: FrameGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז דחפו את המסגרת.', go: 'דחפו את המסגרת לשני הצדדים, ועברו גם דרך $90^\\circ$.',
  options: {
    both: ['ניחשתם ששני האלכסונים מתקצרים.', 'רק אחד מהם מתקצר בכל רגע, והשני מתארך על חשבונו. הם שווים בדיוק כשהפינה ישרה.'],
    swap: ['ניחשתם שאחד מתארך והשני מתקצר.', 'כך יצא. באמצע הדרך יש מצב אחד שבו הם שווים, ואז כל הפינות ישרות.'],
    same: ['ניחשתם שהאלכסונים לא משתנים.', 'הצלעות הן שלא משתנות. האלכסונים תלויים בזווית, והם שווים רק כשהיא $90^\\circ$.'],
  },
});

/** Two sticks of length 6 that cross at 70 degrees. u and v: how far the crossing is from A on AC and from B on BD. */
export const STICK = 6, TILT = 70;
export const crossed = (u: number, v: number): [P, P, P, P] => {
  const s = Math.sin(rad(TILT / 2)), c = Math.cos(rad(TILT / 2));
  // AC falls to the right, BD falls to the left; the angle AOB is 180-70 when seen from above.
  return [p(-u * c, u * s), p(v * c, v * s), p((STICK - u) * c, -(STICK - u) * s), p(-(STICK - v) * c, -(STICK - v) * s)];
};
export type Kind = 'rect' | 'trap' | 'none';
export const kind = (u: number, v: number): Kind => (u === v && u === STICK / 2 ? 'rect' : u === v || u === STICK - v ? 'trap' : 'none');
export const KINDS: [Kind, string, string][] = activity.cases.map(({ id, text, summary }) => [id as Kind, text, summary]);
export type StickGuess = 'always' | 'middle' | 'never';
export const STICKS = ['always', 'middle', 'never'] as const;
export const stickReply = (g: StickGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את המקלות.', go: 'הביאו את נקודת החיתוך לאמצע של שני המקלות, ואז הזיזו אותה משם.',
  options: {
    always: ['ניחשתם שתמיד יוצא מלבן.', 'המקלות נשארו שווים כל הזמן, והמלבן הופיע רק כשנחתכו באמצע של שניהם.'],
    middle: ['ניחשתם שמלבן יוצא רק כשהם נחתכים באמצע.', 'כך יצא. חיתוך באמצע נותן מקבילית, והאורך השווה הופך אותה למלבן.'],
    never: ['ניחשתם שלא יוצא מלבן.', 'יש מצב אחד שבו הוא יוצא: כשנקודת החיתוך היא האמצע של שני המקלות.'],
  },
});
