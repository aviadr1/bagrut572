/** Numbers and replies of the opener "לחשב בלי לדעת את המספר". */
import { talk } from '../sequences/talk';

/** What is on the table after each step: bags with the secret number, and single dots. */
export const STEPS = [
  { bags: 1, dots: 0, say: 'בחרתם מספר', tex: 'x' },
  { bags: 1, dots: 3, say: 'הוספתם $3$', tex: 'x+3' },
  { bags: 2, dots: 6, say: 'כפלתם ב־$2$', tex: '2x+6' },
  { bags: 2, dots: 2, say: 'חיסרתם $4$', tex: '2x+2' },
  { bags: 1, dots: 1, say: 'חילקתם ב־$2$', tex: 'x+1' },
  { bags: 0, dots: 1, say: 'חיסרתם את המספר שבחרתם', tex: '1' },
] as const;
export const value = (step: number, x: number): number => STEPS[step]!.bags * x + STEPS[step]!.dots;
export type TrickGuess = 'depends' | 'one' | 'big';
export const trickReply = talk<TrickGuess>({
  start: 'בחרו ניחוש, ואז לכו צעד אחר צעד עד הסוף.',
  said: { depends: 'ניחשתם שהתוצאה תלויה במספר.', one: 'ניחשתם שתמיד יוצא אותו מספר.', big: 'ניחשתם שמספר גדול נותן תוצאה גדולה.' },
  go: 'הגיעו לסוף עם שני מספרים שונים, והשוו.',
  why: {
    depends: 'הצעדים שבדרך באמת תלויים במספר. אבל בסוף נשארה נקודה אחת בלי אף שק, ולכן יצא $1$ בכל פעם.',
    one: 'רואים גם למה: בצעד האחרון יוצא מהשולחן השק היחיד שנשאר. מה שהיה בתוכו כבר לא משנה, ונשארת נקודה אחת.',
    big: 'זה נכון לאורך הדרך: שק מלא יותר נותן מספר גדול יותר. אבל הצעד האחרון מוציא את השק כולו, ונשאר $1$.',
  },
});
