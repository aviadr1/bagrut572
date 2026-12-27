/** Numbers and replies of the page "האוזן סופרת בכפל". */
import { talk } from './talk';

export const LOW = 440; export const HIGH = 880;
/** Whole hertz whose two ratios agree to three digits. */
export const isMiddle = (f: number): boolean => Math.abs(f / LOW - HIGH / f) < 0.003;
export type EarGuess = 'low' | 'mid' | 'high';
export const earReply = talk<EarGuess>({
  start: 'בחרו ניחוש, ואז הזיזו את הצליל האמצעי.',
  said: { low: 'ניחשתם צליל נמוך מ־$660$.', mid: 'ניחשתם $660$ בדיוק.', high: 'ניחשתם צליל גבוה מ־$660$.' },
  go: 'הזיזו את הצליל האמצעי עד ששני היחסים יהיו שווים.',
  why: {
    low: 'הוא נמצא ב־$622$. משם לשני הצדדים יש אותו כפל, בערך $1.414$.',
    mid: '$660$ נמצא באמצע לפי ההפרש, $220$ מכל צד. אבל מ־$440$ אליו עולים פי $1.5$, וממנו ל־$880$ רק פי $1.33$. שני הכפלים שווים ב־$622$.',
    high: 'יצא הפוך, $622$. ככל שהצליל האמצעי גבוה יותר, הקפיצה הראשונה גדלה והשנייה קטנה. כבר ב־$660$ הראשונה גדולה מדי.',
  },
});

/** After twelve equal multiplications we should be at twice the start. */
export const isOctave = (q: number): boolean => Math.abs(q ** 12 - 2) < 0.005;
export type StepGuess = 'less' | 'even' | 'more';
export const stepReply = talk<StepGuess>({
  start: 'בחרו ניחוש, ואז שנו את המנה עד שהקליד האחרון יגיע לקו.',
  said: { less: 'ניחשתם פחות מ־$8.3\\%$.', even: 'ניחשתם $8.3\\%$ בדיוק.', more: 'ניחשתם יותר מ־$8.3\\%$.' },
  go: 'שנו את המנה עד שהקליד האחרון יגיע בדיוק לקו.',
  why: {
    less: 'מספיקים בערך $5.95\\%$. כל קליד מוסיף אחוזים גם על מה שקודמיו הוסיפו, ולכן מגיעים ל־$100\\%$ מהר יותר.',
    even: '$100$ חלקי $12$ הוא באמת $8.3$, וכך היה יוצא אילו חיברנו. אבל כאן כופלים: $1.083^{12}$ הוא בערך $2.6$, הרבה מעבר ל־$2$. צריך רק $5.95\\%$.',
    more: 'צריך פחות, בערך $5.95\\%$. כל קליד מוסיף אחוזים גם על מה שקודמיו הוסיפו, והתוספות עוזרות זו לזו.',
  },
});

export const Q = 2 ** (1 / 12);
export const key = (n: number): number => LOW * Q ** (n - 1);
export const STARTS = [1, 4, 13] as const; export const LAST_START = 13;
export type PairGuess = 'more' | 'same' | 'less';
export const pairReply = talk<PairGuess>({
  start: 'בחרו ניחוש, ואז הזיזו את הזוג ימינה.',
  said: { more: 'ניחשתם שהיחס יגדל.', same: 'ניחשתם שהיחס לא ישתנה.', less: 'ניחשתם שהיחס יקטן.' },
  go: 'הזיזו את הזוג עד לקליד $13$, ועקבו אחרי ההפרש ואחרי היחס.',
  why: {
    more: 'ההפרש הוא שגדל, מ־$219$ ל־$439$. היחס נשאר $1.498$, כי בין שני הקלידים יש עדיין שבעה כפלים.',
    same: 'הוא נשאר $1.498$ בכל מקום, אף שההפרש הוכפל. בין שני הקלידים יש תמיד שבעה כפלים, ולא חשוב מאיפה התחלנו.',
    less: 'הצלילים באמת גדלים, ולכן נדמה שאותו מרחק ״שווה פחות״. אבל גם ההפרש גדל, מ־$219$ ל־$439$, והיחס נשאר $1.498$.',
  },
});
