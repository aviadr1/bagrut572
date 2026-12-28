/** Numbers and replies of the opener "לחשב בלי לדעת את המספר". */
import { talk } from '../sequences/talk';
import activity from '../../../data/moments/g10-algebra/NumberTrick.json' with { type: 'json' };

/** What is on the table after each step: bags with the secret number, and single dots. */
const stepText = (id: string) => {
  const { text, summary } = activity.cases.find(c => c.id === id)!;
  return { say: text, tex: summary.slice(1, -1) };
};
export const STEPS = [
  { bags: 1, dots: 0, ...stepText('start') },
  { bags: 1, dots: 3, ...stepText('add') },
  { bags: 2, dots: 6, ...stepText('double') },
  { bags: 2, dots: 2, ...stepText('subtract') },
  { bags: 1, dots: 1, ...stepText('halve') },
  { bags: 0, dots: 1, ...stepText('finish') },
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
