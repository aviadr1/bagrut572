/** The poll of 1936, replayed with invented draws, and the kidney stone study. */
import { fmt } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

/** Percent for Roosevelt: of the votes for the two candidates in the election, and in the replay of the magazine's list (100 - 57.08). */
export const VOTE = 62.5, LIST = 42.92;
export const SIZES = [20, 100, 500, 2500, 12500] as const;
/** Draws one by one from people of whom `rate` percent vote Roosevelt, and returns the percent after each size. Always the same draws. */
export function poll(rate: number, seed: number): number[] {
  let s = seed, yes = 0; const out: number[] = [];
  for (let i = 1; i <= SIZES.at(-1)!; i++) { s = (s * 48271) % 2147483647; if (s / 2147483647 < rate / 100) yes++; if ((SIZES as readonly number[]).includes(i)) out.push((100 * yes) / i); }
  return out;
}
export const LOTTERY = poll(VOTE, 16), PHONES = poll(LIST, 4);
export type PollGuess = 'exact' | 'near' | 'wrong';
export const pollReply = (g: PollGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הגדילו את המדגם.', go: 'הגדילו את המדגם עד הסוף והשוו בין שני הקווים.',
  options: {
    exact: ['ניחשתם שמדגם ענק נותן תשובה מדויקת.', `הוא באמת מדויק, אבל לגבי בעלי הרשימה: $${fmt(PHONES.at(-1)!, 1)}\\%$. על כל הבוחרים הוא לא מלמד, כי רובם לא היו ברשימה.`],
    near: ['ניחשתם שהטעות תצטמצם.', `הקפיצות הצטמצמו, והטעות לא. הקו של הרשימה נרגע סביב $${fmt(PHONES.at(-1)!, 1)}\\%$, רחוק מ־$62.5\\%$.`],
    wrong: ['ניחשתם שהסקר יחמיץ את המנצח.', `כך היה. הקו של הרשימה נרגע סביב $${fmt(PHONES.at(-1)!, 1)}\\%$, פחות מחצי, ורוזוולט קיבל $62.5\\%$.`],
  },
});

/** [successes, patients] */
export const STONES = { small: { a: [81, 87], b: [234, 270] }, large: { a: [192, 263], b: [55, 80] }, all: { a: [273, 350], b: [289, 350] } } as const;
export type View = keyof typeof STONES;
export const rate = ([k, n]: readonly [number, number]): number => (100 * k) / n;
export type StoneGuess = 'a' | 'b' | 'same';
export const stoneReply = (g: StoneGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז חברו את שתי הקבוצות.', go: 'לחצו על ״כולם ביחד״.',
  options: {
    a: ['ניחשתם שטיפול א יוביל גם בסך הכול.', 'כך היה צריך להיות אילו לשני הטיפולים היה אותו תמהיל. אבל טיפול א קיבל בעיקר אבנים גדולות, והן קשות יותר. ביחד $78\\%$ מול $83\\%$.'],
    b: ['ניחשתם שהסדר מתהפך.', 'כך קורה: $78\\%$ מול $83\\%$ לטובת ב. הסיבה היא מי קיבל כל טיפול. ל־$270$ מהמטופלים של ב היו אבנים קטנות, ואותן קל לרפא.'],
    same: ['ניחשתם שזה יוצא שווה.', 'קרוב, אבל הסדר אפילו מתהפך: $78\\%$ מול $83\\%$ לטובת ב. לכל טיפול יש תמהיל אחר של מקרים קלים וקשים.'],
  },
});
