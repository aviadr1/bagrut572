/** Numbers and replies of the page "הצל של ספירלה". */
import { rad } from '../../../lib/plot/math';
import { talk } from '../sequences/talk';

export const TURN = 30; export const R = 10;
/** Shadow on the real axis after n steps of 30 degrees on a circle of radius 10. */
export const shadow = (n: number): number => R * Math.cos(rad(TURN * n));
export type MoveGuess = 'equal' | 'middle' | 'edge';
export const moveReply = talk<MoveGuess>({
  start: 'בחרו ניחוש, ואז סובבו את הכדור צעד אחר צעד.',
  said: { equal: 'ניחשתם שהצל זז תמיד באותו מרחק.', middle: 'ניחשתם שהצל זז הכי הרבה באמצע.', edge: 'ניחשתם שהצל זז הכי הרבה בקצה.' },
  go: 'סובבו לפחות עד $90^\\circ$, והשוו את הצעדים של הצל.',
  why: {
    equal: 'הכדור באמת זז באותו מרחק. אבל בקצה הוא זז כמעט רק למעלה, ולכן הצל זז $1.3$. באמצע הוא זז הצידה, והצל זז $5$.',
    middle: 'בקצה הצל זז $1.3$ וליד האמצע $5$. בקצה הכדור זז כמעט רק למעלה, וזה לא נראה בצל. כך בדיוק זזה נדנדה.',
    edge: 'יצא הפוך: $1.3$ בקצה ו $5$ ליד האמצע. בקצה הכדור זז כמעט רק למעלה, ותנועה למעלה לא נראית בצל.',
  },
});

export const SHRINK = 0.95; export const LAPS = [0, 12, 24, 36] as const;
/** Shadow of the shrinking spiral. */
export const fade = (n: number): number => shadow(n) * SHRINK ** n;
export type LapGuess = 'minus' | 'ratio' | 'half';
export const lapReply = talk<LapGuess>({
  start: 'בחרו ניחוש, ואז קדמו את הספירלה עד צעד $24$.',
  said: { minus: 'ניחשתם $0.8$.', ratio: 'ניחשתם $2.9$.', half: 'ניחשתם $5.4$.' },
  go: 'קדמו את הספירלה עד צעד $24$.',
  why: {
    minus: 'כך יוצא אם מורידים שוב $4.6$. אבל הספירלה כופלת ולא מחסרת: בסיבוב נשארו $0.54$ מהמרחק, ולכן אחרי עוד סיבוב $0.54\\cdot5.4\\approx2.9$.',
    ratio: 'בכל סיבוב שלם נשארים $0.54$ מהמרחק, כי $0.95^{12}\\approx0.54$. לכן מ $5.4$ מגיעים ל $2.9$.',
    half: 'הכיוון באמת חוזר על עצמו כל $12$ צעדים, אבל המרחק ממשיך להתכווץ. בכל סיבוב נשארים $0.54$ ממנו, ולכן מגיעים ל $2.9$.',
  },
});

/** Triangles O, a_n, a_{n+1} for a_1 = 10 and q = 0.8 cis 40°. */
export const Q = { r: 0.8, deg: 40 };
export const area = (n: number): number => 0.5 * (R * Q.r ** (n - 1)) * (R * Q.r ** n) * Math.sin(rad(Q.deg));
export type AreaGuess = 'r' | 'r2' | 'same';
export const areaReply = talk<AreaGuess>({
  start: 'בחרו ניחוש, ואז סובבו וכווצו את המשולש הראשון.',
  said: { r: 'ניחשתם $0.8$.', r2: 'ניחשתם $0.64$.', same: 'ניחשתם שהשטחים שווים.' },
  go: 'הזיזו את המחוון עד שהמשולש הראשון יכסה את השני.',
  why: {
    r: 'כל צלע באמת התכווצה פי $0.8$. אבל בשטח כופלים בסיס בגובה, ושניהם התכווצו. לכן השטח נכפל ב $0.8^2=0.64$.',
    r2: 'גם הבסיס וגם הגובה התכווצו פי $0.8$, ולכן השטח נכפל ב $0.8\\cdot0.8=0.64$: מ $25.71$ ל $16.46$.',
    same: 'הזוויות באמת שוות, ולכן המשולשים דומים. אבל בדרך התכווצנו: כל צלע נכפלה ב $0.8$, והשטח ב $0.64$.',
  },
});
