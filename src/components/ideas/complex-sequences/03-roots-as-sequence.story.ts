/** Numbers and replies of the page "הגלגל שמסתובב לאחור". */
import { gcd, geoTerm, mod, type Polar } from '../../../lib/plot/math';
import { talk } from '../sequences/talk';

export const SPOKES = 8; export const FPS = 24; const GAP = 360 / SPOKES;
export const SPEEDS = [1, 2, 2.9, 3, 3.1] as const;
/** Degrees the wheel really turns between two pictures. */
export const turned = (speed: number): number => (speed * 360) / FPS;
/** The smallest turn that explains the same picture: spokes are alike, so 45 degrees leave no trace. */
export const looks = (speed: number): number => { const d = Math.round(mod(turned(speed), GAP) * 1e6) / 1e6; return d > GAP / 2 ? Math.round((d - GAP) * 1e6) / 1e6 : d; };
export const looksText = (speed: number): string => { const d = looks(speed); return d === 0 ? 'עומד' : `$${Math.abs(d)}^\\circ$ ${d < 0 ? 'לאחור' : 'קדימה'}`; };
export type WheelGuess = 'fast' | 'still' | 'back';
export const wheelReply = talk<WheelGuess>({
  start: 'בחרו ניחוש, ואז סובבו את הגלגל $2.9$ פעמים בשנייה.',
  said: { fast: 'ניחשתם שהוא ייראה מסתובב מהר קדימה.', still: 'ניחשתם שהוא ייראה עומד.', back: 'ניחשתם שהוא ייראה מסתובב לאט לאחור.' },
  go: 'בחרו $2.9$ סיבובים בשנייה והפעילו את הסרט.',
  why: {
    fast: 'כך הוא באמת מסתובב, $43.5^\\circ$ בין תמונה לתמונה. אבל החישורים זהים. כל חישור נחת $1.5^\\circ$ לפני המקום של שכנו, והעין רואה זחילה לאחור.',
    still: 'כמעט. ב־$3$ סיבובים בשנייה כל חישור נוחת בדיוק במקום של שכנו. ב־$2.9$ חסרות לו $1.5^\\circ$, ולכן הגלגל נראה זוחל לאחור.',
    back: 'בין תמונה לתמונה הוא מסתובב $43.5^\\circ$. עד לשכן יש $45^\\circ$, ולכן כל חישור נראה כאילו זז $1.5^\\circ$ לאחור.',
  },
});

export const HOURS = 12; export const JUMPS = [1, 2, 3, 4, 5, 7] as const;
export const visits = (k: number): number => HOURS / gcd(HOURS, k);
/** The hour after `n` jumps, 1..12. */
export const hour = (k: number, n: number): number => mod(k * n, HOURS) || HOURS;
export type JumpGuess = 'three' | 'six' | 'all';
export const jumpReply = talk<JumpGuess>({
  start: 'בחרו ניחוש, ואז קפצו $5$ שעות בכל פעם.',
  said: { three: 'ניחשתם $3$ שעות.', six: 'ניחשתם $6$ שעות.', all: 'ניחשתם את כל $12$ השעות.' },
  go: 'בחרו קפיצה של $5$ וקפצו עד שחוזרים ל־$12$.',
  why: {
    three: 'אחרי שלוש קפיצות עברנו כבר סיבוב שלם, אבל נחתנו על $3$ ולא על $12$. חוזרים רק אחרי $60$ שעות, ועד אז ביקרנו בכולן.',
    six: 'אחרי שש קפיצות אנחנו ב־$6$, בדיוק באמצע הדרך. חוזרים ל־$12$ רק אחרי $60$ שעות, ועד אז ביקרנו בכל $12$ השעות.',
    all: 'חוזרים ל־$12$ כשמספר השעות מתחלק גם ב־$5$ וגם ב־$12$. הראשון כזה הוא $60$, כלומר $12$ קפיצות.',
  },
});

/** Solutions of z^6 = 64 in order: a_1 = 2, q = cis 60°. */
export const ROOT: Polar = { r: 2, deg: 0 }; export const STEP: Polar = { r: 1, deg: 60 };
export const term = (m: number): Polar => geoTerm(ROOT, STEP, m); export const place = (m: number): number => mod(m - 1, 6) + 1;
export const FAR = [4, 10, 16, 100] as const;
export type FarGuess = 'new' | 'three' | 'four';
export const farReply = talk<FarGuess>({
  start: 'בחרו ניחוש, ואז התקדמו באיברים.',
  said: { new: 'ניחשתם שהוא יגיע לנקודה חדשה.', three: 'ניחשתם שהוא שווה ל־$a_3$.', four: 'ניחשתם שהוא שווה ל־$a_4$.' },
  go: 'עברו ל־$a_{10}$, ל־$a_{16}$ ואז ל־$a_{100}$.',
  why: {
    new: 'אין נקודות חדשות. $a_7$ כבר חזר ל־$a_1$, ומשם הכול חוזר. מ־$a_1$ ל־$a_{100}$ יש $99$ צעדים: $16$ סיבובים ועוד $3$ צעדים, אל $a_4$.',
    three: 'השארית של $99$ בחלוקה ל־$6$ היא באמת $3$, אבל זה מספר הצעדים מ־$a_1$. שלושה צעדים מביאים לאיבר הרביעי.',
    four: 'מ־$a_1$ ל־$a_{100}$ יש $99$ צעדים. $96$ מהם הם $16$ סיבובים שלמים, ונשארים $3$ צעדים, מ־$a_1$ אל $a_4$.',
  },
});
