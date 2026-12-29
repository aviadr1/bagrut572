/** Numbers and replies of the page "המקום שאליו הכול נמשך". */
import { talk } from './talk';

/** Terms of a_{n+1} = q·a_n + d, from a start, after n steps. */
export const steps = (start: number, q: number, d: number, n: number): number[] => { const out = [start]; for (let i = 0; i < n; i++) out.push(q * out[i]! + d); return out; };
export const STARTS = [10, 5, 2, -6] as const; export const PULL_STEPS = 10;
export const pull = (start: number, n: number): number => steps(start, 0.5, 1, n)[n]!;
export type PullGuess = 'apart' | 'zero' | 'same';
export const pullReply = talk<PullGuess>({
  start: 'בחרו ניחוש, ואז התקדמו מכל אחת מההתחלות.',
  said: { apart: 'ניחשתם שכל התחלה תגיע למקום אחר.', zero: 'ניחשתם ששתיהן יגיעו ל $0$.', same: 'ניחשתם ששתיהן יגיעו לאותו מספר.' },
  go: 'התקדמו עד הסוף גם מ $10$ וגם מ $-6$.',
  why: {
    apart: 'אחרי עשרה צעדים מ $10$ הגענו ל $2.008$, ומ $-6$ ל $1.992$. החצייה מכווצת בכל צעד גם את ההבדל ביניהן.',
    zero: 'החצייה באמת מושכת ל $0$, אבל בכל צעד מוסיפים $1$. שתי הפעולות מתאזנות ב $2$, ולשם הגיעו שתיהן.',
    same: 'שתיהן מגיעות קרוב ל $2$. זה המספר היחיד שהצעד לא מזיז: חצי מ $2$ ועוד $1$ הוא שוב $2$.',
  },
});

/** a_{n+1} = 3a_n + 4 from 1. */
export const TERMS = steps(1, 3, 4, 3);
export const ratios = (c: number): [number, number] => [(TERMS[1]! - c) / (TERMS[0]! - c), (TERMS[2]! - c) / (TERMS[1]! - c)];
export const isOrigin = (c: number): boolean => c === -2;
export type FromGuess = '0' | '4' | '-2';
export const fromReply = talk<FromGuess>({
  start: 'בחרו ניחוש, ואז הזיזו את נקודת המדידה.',
  said: { '0': 'ניחשתם $0$.', '4': 'ניחשתם $4$, המספר שמוסיפים בכל צעד.', '-2': 'ניחשתם $-2$.' },
  go: 'הזיזו את נקודת המדידה עד ששני היחסים יהיו שווים.',
  why: {
    '0': 'משם היחסים הם $7$ ואז $3.57$, והם משתנים. רק מ $-2$ המרחקים $3,9,27$ גדלים פי $3$ בכל צעד.',
    '4': 'ה $4$ באמת קובע, אבל לא ישר. צריך מספר שהצעד מחזיר לעצמו, וזה $-2$: $3\\cdot(-2)+4=-2$. משם המרחקים הם $3,9,27$.',
    '-2': 'משם המרחקים הם $3,9,27$, ובכל צעד הם גדלים פי $3$. ו $-2$ הוא גם המספר שהצעד לא מזיז: $3\\cdot(-2)+4=-2$.',
  },
});

/** Milligrams right after the dose of day n: a share stays for a day, then 100 more. */
export const STAY = 0.435; export const DAILY = 100; export const LEVEL = DAILY / (1 - STAY);
export const dose = (first: number, day: number): number => steps(first, STAY, DAILY, day - 1)[day - 1]!;
export const FIRST = [100, 200, 400] as const; export const DAYS = 8;
export type DoseGuess = 'double' | 'hundred' | 'none';
export const doseReply = talk<DoseGuess>({
  start: 'בחרו ניחוש, ואז עברו על הימים בכל אחת מההתחלות.',
  said: { double: 'ניחשתם שתהיה פי $2$ תרופה.', hundred: 'ניחשתם שיהיו $100$ מ״ג יותר.', none: 'ניחשתם שכמעט לא יהיה הבדל.' },
  go: 'הגיעו ליום $8$ גם כשמתחילים ב $100$ וגם כשמתחילים ב $200$.',
  why: {
    double: 'ביום הראשון זה נכון. אבל בכל יממה נשארים רק $0.435$ מההבדל, ואחרי שבוע הוא $0.3$ מ״ג. שתי הדרכים מגיעות בערך ל $177$.',
    hundred: 'ביום הראשון זה נכון. אבל גם ההבדל מתפרק: בכל יממה נשארים ממנו $0.435$, ואחרי שבוע $0.3$ מ״ג בלבד.',
    none: 'ביום $8$ ההבדל הוא $0.3$ מ״ג, ושתי הדרכים קרובות ל $177$. הכמות הכפולה לא משנה לאן מגיעים, רק כמה מהר.',
  },
});
