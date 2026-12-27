/** Numbers and replies of the page "חצים שמוחקים זה את זה". */
import { abs, dist, gcd, p, partialSums, sumCentre, toP, type P } from '../../../lib/plot/math';
import { talk } from '../sequences/talk';

const ONE = p(1, 0);
export const walk = (deg: number, n: number, r = 1): P[] => partialSums(ONE, toP({ r, deg }), n);
export const far = (n: number): number => abs(walk(10, n)[n]!);
export const STOPS = [9, 18, 27, 36] as const;
export type FarGuess = '36' | '11' | '0';
export const farReply = talk<FarGuess>({
  start: 'בחרו ניחוש, ואז לכו צעד אחר צעד.',
  said: { '36': 'ניחשתם מרחק $36$.', '11': 'ניחשתם מרחק של בערך $11$.', '0': 'ניחשתם מרחק $0$.' },
  go: 'לכו עד הצעד ה־$36$.',
  why: {
    '36': 'זה אורך הדרך, והמרחק היה כזה בלי פניות. אבל $36$ פניות של $10^\\circ$ הן סיבוב שלם, ולכן חזרנו להתחלה.',
    '11': 'זה המרחק באמצע הדרך, אחרי $18$ צעדים. משם כל צעד מוחק צעד מהחצי הראשון, כי הוא בכיוון ההפוך. בסוף המרחק $0$.',
    '0': 'שלושים ושש פניות של $10^\\circ$ הן סיבוב שלם. כל צעד בחצי השני הפוך לצעד מהחצי הראשון ומוחק אותו.',
  },
});

export const ANGLES = [90, 60, 72, 144, 100] as const;
/** Steps until the path closes for the first time, and full turns on the way. */
export const closes = (deg: number): { n: number; turns: number } => { const n = 360 / gcd(360, deg); return { n, turns: (n * deg) / 360 }; };
export type CloseGuess = 'never' | 'three' | 'five';
export const closeReply = talk<CloseGuess>({
  start: 'בחרו ניחוש, ואז בחרו $144^\\circ$ ולכו עד שהמסלול נסגר.',
  said: { never: 'ניחשתם שהמסלול לא ייסגר.', three: 'ניחשתם $3$ צעדים.', five: 'ניחשתם $5$ צעדים.' },
  go: 'בחרו $144^\\circ$ ולכו עד שהמסלול נסגר.',
  why: {
    never: '$144$ באמת לא מחלק את $360$, ולכן לא נסגרים בסיבוב אחד. אבל אחרי $5$ צעדים פנינו $720^\\circ$, שני סיבובים שלמים, וחזרנו.',
    three: 'אחרי $3$ צעדים פנינו $432^\\circ$, יותר מסיבוב אחד ופחות משניים. צריך סך פניות של סיבובים שלמים, וזה קורה אחרי $5$ צעדים: $720^\\circ$.',
    five: '$5\\cdot144=720$, וזה שני סיבובים שלמים. בסיבוב אחד לא נסגרים, כי $360$ לא מתחלק ב־$144$, ולכן יצא כוכב.',
  },
});

export const SHORT = { r: 0.9, deg: 60 }; export const CENTRE = sumCentre(ONE, toP(SHORT))!;
export const gap = (n: number): number => dist(walk(SHORT.deg, n, SHORT.r)[n]!, CENTRE);
export const COUNTS = [1, 10, 20, 40] as const;
export type EndGuess = 'start' | 'point' | 'never';
export const endReply = talk<EndGuess>({
  start: 'בחרו ניחוש, ואז לכו עד הצעד ה־$40$.',
  said: { start: 'ניחשתם שנחזור להתחלה.', point: 'ניחשתם שנתקרב לנקודה אחרת.', never: 'ניחשתם שלא נתקרב לשום מקום.' },
  go: 'לכו עד הצעד ה־$40$.',
  why: {
    start: 'עם צעדים שווים זה היה קורה. כאן הצעד הרביעי, ההפוך לראשון, קצר ממנו ולא מוחק את כולו. הגענו לנקודה $0.60+0.86i$.',
    point: 'הגענו לנקודה $0.60+0.86i$. כל צעד מקרב אותנו אליה באותו יחס, $0.9$.',
    never: 'אנחנו באמת ממשיכים להסתובב, אבל הצעדים מתקצרים, ואחרי $40$ צעדים המרחק מהנקודה $0.60+0.86i$ הוא רק $0.015$.',
  },
});
