/ Families with two children, and a test for a rare illness: in both, the group we look at gets smaller. */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

export type Known = 'all' | 'older' | 'any';
/ [first child is a girl, second child is a girl] */
export const KINDS = [[true, true], [true, false], [false, true], [false, false]] as const;
export const stays = (k: Known, [a, b]: readonly [boolean, boolean]): boolean => (k === 'all' ? true : k === 'older' ? a : a || b);
export const left = (k: Known): number => KINDS.filter((x) => stays(k, x)).length;
export type KidGuess = 'half' | 'third' | 'quarter';
export const kidReply = (g: KidGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז השאירו רק את המשפחות המתאימות.', go: 'לחצו על ״לפחות בת אחת״ וספרו מי נשאר.',
  options: {
    half: ['ניחשתם חצי.', 'חצי מתקבל כשיודעים שהבכורה בת: אז נשארים שני סוגים. ״לפחות בת אחת״ משאיר שלושה סוגים, ורק באחד מהם שתי בנות. לכן $\\frac13$.'],
    third: ['ניחשתם שליש.', 'כך יוצא: נשארו שלושה סוגים שווים, ורק באחד מהם שתי בנות.'],
    quarter: ['ניחשתם רבע.', 'רבע הוא החלק מתוך כל המשפחות. אבל המשפחות עם שני בנים כבר לא בקבוצה. נשארו שלושה סוגים, ולכן $\\frac13$.'],
  },
});

export const RATES = [1, 5, 10, 30, 50] as const;
/ Of a thousand people: the test finds 80% of the sick and is wrong for 10% of the healthy. */
export const people = (rate: number): { sick: number; hit: number; miss: number; alarm: number; clear: number; positive: number } => {
  const sick = 10 * rate, hit = 8 * rate, alarm = (1000 - sick) / 10;
  return { sick, hit, miss: sick - hit, alarm, clear: 1000 - sick - alarm, positive: hit + alarm };
};
export const chance = (rate: number): string => fmt((100 * people(rate).hit) / people(rate).positive, 1);
export type TestGuess = 'high' | 'half' | 'low';
export const testReply = (g: TestGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז השאירו רק את מי שקיבלו תשובה חיובית.', go: 'סמנו ״להשאיר רק תשובות חיוביות״, כשהמחוון על $1\\%$.',
  options: {
    high: ['ניחשתם בערך $80\\%$.', '$80\\%$ הוא החלק של התשובות החיוביות מתוך החולים. כאן שואלים הפוך: כמה חולים יש מתוך החיוביים. נשארו $107$, ורק $8$ מהם חולים.'],
    half: ['ניחשתם בערך חצי.', 'חצי היה מתקבל אילו מספר החולים והבריאים בין החיוביים היה שווה. כאן $8$ חולים מול $99$ בריאים, כלומר בערך $7.5\\%$.'],
    low: ['ניחשתם פחות מ $10\\%$.', 'כך יוצא: $8$ מתוך $107$, בערך $7.5\\%$. הבריאים רבים כל כך, שעשירית מהם היא יותר מכל החולים.'],
  },
});
