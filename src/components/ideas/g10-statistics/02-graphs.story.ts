/** Waiting times of the Old Faithful geyser in different groups, and a drawing that grows in two directions. */
import { answer, type Said } from '../answer';

/** How many of the 272 waits lasted 40, 41, ... 100 minutes (data set "faithful"). */
export const WAITS = [0, 0, 0, 1, 0, 3, 5, 4, 3, 5, 5, 6, 5, 7, 9, 6, 4, 3, 4, 7, 6, 0, 4, 3, 4, 3, 2, 1, 1, 2, 4, 5, 1, 7, 6, 8, 9, 12, 15, 10, 8, 13, 12, 14, 10, 6, 6, 2, 6, 3, 6, 1, 1, 2, 1, 0, 1, 0, 0, 0, 0];
export const FROM = 40, TO = 100, WIDTHS = [60, 30, 20, 10, 5, 2] as const;
export const TOTAL = WAITS.reduce((a, b) => a + b, 0), MEAN = WAITS.reduce((s, f, i) => s + f * (FROM + i), 0) / TOTAL;
export const groups = (w: number): number[] => Array.from({ length: (TO - FROM) / w }, (_, i) => WAITS.slice(i * w, (i + 1) * w).reduce((a, b) => a + b, 0));
/** How many waits lasted from a to b minutes, both included. */
export const between = (a: number, b: number): number => WAITS.slice(a - FROM, b - FROM + 1).reduce((x, y) => x + y, 0);
/** Hills: groups higher than both neighbours. */
export const hills = (f: number[]): number => f.filter((v, i) => v > (f[i - 1] ?? 0) && v > (f[i + 1] ?? 0)).length;
export type WaitGuess = 'mean' | 'two' | 'any';
export const waitReply = (g: WaitGuess | '', seen: number[]): Said => answer(g, seen.some((w) => w <= 10), {
  ask: 'בחרו ניחוש, ואז הקטינו את רוחב הקבוצות.', go: 'הקטינו את הרוחב עד $10$ דקות או פחות.',
  options: {
    mean: ['ניחשתם שרוב ההמתנות קרובות לממוצע.', `דווקא שם יש שקע. רק $${between(66, 76)}$ מתוך $272$ ההמתנות נמצאות עד $5$ דקות מ־$71$. בין $75$ ל־$85$ דקות יש $${between(75, 85)}$.`],
    two: ['ניחשתם שיש שני סוגים של המתנות.', `כך זה נראה: גבעה סביב $55$ דקות וגבעה גדולה יותר סביב $80$. הממוצע, $71$, נמצא בשקע שביניהן.`],
    any: ['ניחשתם שההמתנות מתחלקות שווה.', `יש מקומות צפופים ומקומות כמעט ריקים: $${between(75, 85)}$ המתנות בין $75$ ל־$85$ דקות, ורק $${between(65, 70)}$ בין $65$ ל־$70$.`],
  },
});

export const area = (k: number): number => k * k;
export type NoteGuess = 'two' | 'three' | 'four';
export const noteReply = (g: NoteGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הגדילו את השטר פי $2$.', go: 'הגדילו את השטר פי $2$ וספרו כמה שטרות קטנים נכנסים בו.',
  options: {
    two: ['ניחשתם פי $2$, כמו ההכנסה.', 'הרוחב גדל פי $2$, וגם הגובה. לכן נכנסים בשטר הגדול $4$ שטרות קטנים, והעין רואה פי $4$.'],
    three: ['ניחשתם פי $3$.', 'קרוב, אבל יש שתי שורות ובכל שורה שני שטרות: $2\\cdot2=4$.'],
    four: ['ניחשתם פי $4$.', 'כך יוצא: שתי שורות ובכל אחת שני שטרות. ההכנסה גדלה פי $2$, ובציור נראה כאילו היא גדלה פי $4$.'],
  },
});
