/** Numbers and replies of the page "לחצות נהר". */
import type { Said } from '../Story';
import { add, dist, p, rad, scale, sub, type P } from '../../../lib/plot/math';
import { answer } from './moment';

export const WIDTH = 100; export const SWIM = 1; export const CURRENT = 0.5;
/** Aim: degrees against the current (negative: with it). Time in seconds, landing in metres downstream. */
export const crossing = (aim: number): { time: number; land: number } => { const time = WIDTH / (SWIM * Math.cos(rad(aim))); return { time, land: (CURRENT - SWIM * Math.sin(rad(aim))) * time }; };
export const AIMS = [30, 0, -30] as const;
export type RiverGuess = 'straight' | 'against' | 'with';
export const riverReply = (g: RiverGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז שנו את כיוון השחייה.', todo: 'נסו $30^\\circ$ נגד הזרם וגם $30^\\circ$ עם הזרם, והשוו זמנים.',
  said: { straight: 'ניחשתם: מי שמכוון ישר.', against: 'ניחשתם: מי שמכוון נגד הזרם.', with: 'ניחשתם: מי שמכוון עם הזרם.' },
  end: { straight: 'הוא מגיע אחרי $100$ שניות, והשאר אחרי $115.5$. כל המאמץ שלו הולך לחצייה. הזרם מזיז אותו הצידה, אבל לא מעכב אותו.', against: 'הוא נוחת בדיוק ממול, אבל אחרי $115.5$ שניות במקום $100$. חלק מהמאמץ הלך על ביטול הזרם ולא על חצייה.', with: 'הוא באמת נע מהר יותר, אבל המהירות הנוספת היא לאורך הנהר. לגדה הוא מגיע אחרי $115.5$ שניות, במקום $100$.' },
});

export const U = p(2, -0.5); export const V = p(1, 2);
/** Where alpha u + beta v ends. */
export const arrive = (a: number, b: number): P => add(scale(U, a), scale(V, b));
export const GOAL = { a: 1.5, b: 2 }; export const TARGET = arrive(GOAL.a, GOAL.b);
/** Distance of the target from the line that starts at alpha u and runs along v. */
export const miss = (a: number): number => { const w = sub(TARGET, scale(U, a)); return Math.abs(w.x * V.y - w.y * V.x) / Math.hypot(V.x, V.y); };
export const ALPHAS = [0.5, 1, 1.5, 2, 2.5] as const;
export type WaysGuess = 'one' | 'few' | 'many';
export const waysReply = (g: WaysGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז נסו להגיע ל $P$ בשני המחוונים.', todo: 'קודם הזיזו את $\\alpha$ עד שהקו המקווקו עובר דרך $P$. אחר כך כוונו את $\\beta$.',
  said: { one: 'ניחשתם דרך אחת.', few: 'ניחשתם כמה דרכים.', many: 'ניחשתם אינסוף דרכים.' },
  end: { one: 'הגעתם עם $\\alpha=1.5$ ו $\\beta=2$. בכל $\\alpha$ אחר הקו המקווקו לא עובר דרך $P$, ואז שום $\\beta$ לא יעזור.', few: 'אבל רק ב $\\alpha=1.5$ הקו המקווקו עובר דרך $P$, ועליו רק $\\beta=2$ מגיע אליה. אין צירוף שני.', many: 'יש אינסוף מסלולים מפותלים, אבל בכולם סך הצעדים אותו סך: $1.5$ פעמים $\\underline u$ ו $2$ פעמים $\\underline v$. צירוף אחר של $\\alpha$ ו $\\beta$ מסתיים במקום אחר.' },
});

export const centroid = (a: P, b: P, c: P): P => scale(add(add(a, b), c), 1 / 3);
export const medianParts = (a: P, b: P, c: P): { top: number; bottom: number } => { const g = centroid(a, b, c); return { top: dist(a, g), bottom: dist(g, scale(add(b, c), 0.5)) }; };
export type BalanceGuess = 'middle' | 'side' | 'depends';
export const balanceReply = (g: BalanceGuess | '', moved: boolean): Said => answer(g, moved, {
  ask: 'נחשו קודם. שאר התיכונים יופיעו אחרי הניחוש.', todo: 'גררו קודקוד ושנו את המשולש הרבה. עקבו אחרי היחס.',
  said: { middle: 'ניחשתם שבאמצע התיכון.', side: 'ניחשתם שקרוב יותר לצלע.', depends: 'ניחשתם שזה תלוי במשולש.' },
  end: { middle: 'הנקודה קרובה יותר לצלע: הקטע מהקודקוד ארוך פי $2$ מהקטע אל הצלע. זה קרה גם אחרי ששיניתם את המשולש.', side: 'היא קרובה פי $2$, בדיוק, וגם אחרי ששיניתם את המשולש.', depends: 'האורכים באמת השתנו. היחס ביניהם נשאר $2$ בכל משולש.' },
});
