/** Numbers and replies of the page "למה אין ענקים". No React. */
import { answer, type Said } from '../answer';
import { p, rad, type P } from '../../../lib/plot/math';

/** Everything k times longer: bone cross-sections grow by k^2, weight by k^3. */
export const bone = (k: number): number => k ** 2;
export const weight = (k: number): number => k ** 3;
export const load = (k: number): number => weight(k) / bone(k);
export const K_ROWS = [1, 2, 3, 5, 10];
export type LoadGuess = 'same' | 'ten' | 'hundred';
export const LOAD_GUESSES: LoadGuess[] = ['same', 'ten', 'hundred'];
export const loadReply = (g: LoadGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הגדילו את הקובייה.', go: 'המשיכו עד הגדלה פי $10$.',
  options: {
    same: ['ניחשתם שהעומס לא ישתנה.', 'העצם באמת עבה יותר, פי $100$ בשטח החתך. אבל המשקל גדל פי $1000$, ולכן כל סמ״ר נושא פי $10$.'],
    ten: ['ניחשתם פי $10$.', 'כך יצא: משקל פי $1000$ מתחלק על שטח שגדל רק פי $100$. העומס גדל בדיוק כמו האורך, $\\frac{k^3}{k^2}=k$.'],
    hundred: ['ניחשתם פי $100$.', 'פי $100$ גדל שטח החתך של העצם. המשקל גדל פי $1000$, והעומס הוא היחס ביניהם: פי $10$.'],
  },
});

/** A flag that is easy to recognise after a fold or a turn. */
export const FLAG: P[] = [p(1, 0.6), p(1, 4), p(3.6, 3.1), p(1.5, 2.2), p(1.5, 0.6)];
export const foldY = (a: P): P => p(-a.x, a.y);
export const foldX = (a: P): P => p(a.x, -a.y);
export const turn = (a: P, deg: number): P => { const c = Math.cos(rad(deg)), s = Math.sin(rad(deg)); return p(a.x * c - a.y * s, a.x * s + a.y * c); };
export type TurnGuess = 'back' | 'half' | 'quarter';
export const TURN_GUESSES: TurnGuess[] = ['back', 'half', 'quarter'];
export const turnReply = (g: TurnGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז קפלו פעמיים וסובבו.', go: 'הפעילו את שני הקיפולים, ואז סובבו את הדגל המקווקו עד שיכסה את הצבעוני.',
  options: {
    back: ['ניחשתם שהדגל יחזור למקומו.', 'שני קיפולים לאורך אותו ציר באמת מתבטלים. כאן הצירים שונים: הראשון החליף ימין ושמאל, והשני מעלה ומטה.'],
    half: ['ניחשתם חצי סיבוב.', 'כך יצא: הדגל המקווקו מכסה אותו ב $180^\\circ$. כל נקודה $(x,y)$ עברה ל $(-x,-y)$.'],
    quarter: ['ניחשתם רבע סיבוב.', 'ברבע סיבוב הדגל שוכב על הצד. אחרי שני הקיפולים הוא זקוף והפוך, וזה קורה רק ב $180^\\circ$.'],
  },
});
