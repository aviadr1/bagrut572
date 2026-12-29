/** Numbers and replies of the page "להשלים את הפינה החסרה". */
import { talk } from '../sequences/talk';

export const TARGET = 39;
export const shape = (x: number): number => x * x + 10 * x;
export const whole = (x: number): number => (x + 5) ** 2;
export const SIDES = [1, 2, 3] as const;
export type CornerGuess = 'ten' | 'twentyfive' | 'hundred';
export const cornerReply = talk<CornerGuess>({
  start: 'בחרו ניחוש, ואז השלימו את הפינה.',
  said: { ten: 'ניחשתם שחסר $10$.', twentyfive: 'ניחשתם שחסר $25$.', hundred: 'ניחשתם שחסר $100$.' },
  go: 'השלימו את הפינה, ואז הזיזו את $x$ עד שהשטח בלי הפינה הוא $39$.',
  why: {
    ten: 'המספר $10$ הוא הרוחב של שתי הרצועות יחד. כל אחת ברוחב $5$, והפינה ביניהן היא $5$ על $5$. חסר $25$, ואז $39+25=64$.',
    twentyfive: 'הפינה היא $5$ על $5$, כי כל רצועה ברוחב $5$. היא לא תלויה ב $x$. יחד $39+25=64$, ולכן הצלע השלמה היא $8$ ו $x=3$.',
    hundred: 'זה $10$ בריבוע. אבל לכל צד הולכת רק חצי מהרצועה, ולכן הפינה היא $5$ על $5$. חסר $25$, ואז $39+25=64$.',
  },
});

export const POINTS = [0, 3, 5] as const;
export type CountGuess = 'one' | 'two' | 'all';
export const countReply = talk<CountGuess>({
  start: 'בחרו ניחוש, ואז חפשו מקומות שבהם שני הגבהים שווים.',
  said: { one: 'ניחשתם מספר אחד.', two: 'ניחשתם שני מספרים.', all: 'ניחשתם שכל המספרים מתאימים.' },
  go: 'עברו על כל התחום, מ $-1$ עד $6$.',
  why: {
    one: 'את $5$ מוצאים כשמחלקים ב $x$. אבל גם ב $x=0$ שני הצדדים שווים, והחלוקה מחקה אותו כי ב $0$ אי אפשר לחלק.',
    two: 'שני הגרפים נפגשים ב $0$ וב $5$. מי שמחלק ב $x$ מוצא רק את $5$, כי החלוקה מניחה ש $x$ אינו $0$.',
    all: 'ב $x=3$ יוצא $9$ מול $15$, ולכן לא כולם. השוויון מתקיים רק בשתי נקודות: $0$ ו $5$.',
  },
});
