/** Numbers and replies of the page "הדף שנשאר אותה צורה". */
import { talk } from '../sequences/talk';

/** A sheet with sides 1 and r is folded across its long side. The ratio of the half: long side over short side. */
export const half = (r: number): number => 2 / r;
export const RATIOS = [2, 1.5, 1.41] as const;
export type FoldGuess = 'two' | 'mid' | 'root';
export const foldReply = talk<FoldGuess>({
  start: 'בחרו ניחוש, ואז שנו את אורך הדף.',
  said: { two: 'ניחשתם פי $2$.', mid: 'ניחשתם פי $1.5$.', root: 'ניחשתם פי $1.41$ בערך.' },
  go: 'חפשו את האורך שבו שני היחסים נפגשים.',
  why: {
    two: 'דף שארוך פי $2$ מתקפל לריבוע, והיחס שלו הוא $1$. צריך דף קצר יותר. שני היחסים נפגשים ליד $1.41$.',
    mid: 'קרוב, אבל לא מספיק: החצי של דף כזה ארוך רק פי $1.33$. שני היחסים נפגשים ליד $1.41$.',
    root: 'שם שני היחסים כמעט שווים: $1.41$ ו $1.42$. המספר המדויק הוא זה שכפול עצמו נותן $2$, כלומר $\\sqrt2$.',
  },
});

export const LEG = 3;
export const direct = (b: number): number => Math.hypot(LEG, b);
export const LEGS = [0, 2, 4] as const;
export type WalkGuess = 'five' | 'seven' | 'twentyfive';
export const walkReply = talk<WalkGuess>({
  start: 'בחרו ניחוש, ואז האריכו את הצלע השנייה.',
  said: { five: 'ניחשתם $5$.', seven: 'ניחשתם $7$.', twentyfive: 'ניחשתם $25$.' },
  go: 'הגיעו לצלע $4$, והשוו את הקיצור לדרך סביב.',
  why: {
    five: 'קודם מחברים: $9+16=25$. אחר כך מוציאים שורש. בציור זה הקיצור באלכסון, והוא קצר מהדרך סביב, שאורכה $7$.',
    seven: 'זה $3+4$, אורך הדרך סביב. השורש של הסכום הוא הקיצור באלכסון, והוא תמיד קצר יותר: כאן $5$.',
    twentyfive: 'זה הסכום $9+16$, והוא באמת הצעד הראשון. נשאר להוציא שורש: $\\sqrt{25}=5$, אורך הקיצור באלכסון.',
  },
});
