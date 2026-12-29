/** Numbers and replies of the page "מאיפה בא 2.718". Kept apart from the drawings so that they can be tested. */
import { fmt } from '../../../lib/plot/math';

/** Money after a year at 100%, with interest added n times. log1p keeps the digits when n is large. */
export const yearEnd = (n: number): number => Math.exp(n * Math.log1p(1 / n));
/** Money after `t` of the year (0..1): it grows only when a period ends. */
export const during = (n: number, t: number): number => Math.exp(Math.floor(n * t + 1e-9) * Math.log1p(1 / n));
export const SPLITS = [
  { n: 1, name: 'פעם בשנה' }, { n: 2, name: 'פעמיים' }, { n: 4, name: '4 פעמים' }, { n: 12, name: 'כל חודש' }, { n: 365, name: 'כל יום' }, { n: 31536000, name: 'כל שנייה' },
] as const;
/** Two digits are enough until the differences get small. */
export const money = (n: number): string => fmt(yearEnd(n), n < 300 ? 2 : 4);

export type BankGuess = '' | 'under3' | 'mid' | 'over10';
export function bankReply(g: BankGuess, seen: number[]): { text: string; done: boolean } {
  const best = money(Math.max(...seen)); const all = seen.length === SPLITS.length;
  if (!g) return { text: all ? `ראיתם את כל האפשרויות. גם בחישוב בכל שנייה יש רק $${best}$ שקלים.` : 'בחרו ניחוש, ואז חלקו את השנה ליותר ויותר חלקים.', done: false };
  const said = { under3: 'ניחשתם שלא נעבור את $3$.', mid: 'ניחשתם שנעצור בין $3$ ל $10$.', over10: 'ניחשתם שנעבור את $10$.' }[g];
  if (!all) return { text: `${said} בינתיים הגענו ל $${best}$. נסו גם את שאר האפשרויות, ושימו לב כמה כל אחת מוסיפה.`, done: false };
  const why = { under3: `וזה מה שקרה: $${best}$, גם כשמחשבים בכל שנייה. מה שעוצר אותנו הוא התוספות, שהולכות וקטנות.`,
    mid: `יצא פחות. אפילו חישוב בכל שנייה נותן $${best}$, ול $3$ חסרים בערך $${fmt((3 - yearEnd(31536000)) * 100, 0)}$ אגורות. התוספות קטנות מהר מדי.`,
    over10: `זה הגיוני, כי באמת כל חלוקה מוסיפה כסף. אבל התוספת קטנה בכל פעם, וגם חישוב בכל שנייה נותן רק $${best}$.` }[g];
  return { text: `${said} ${why}`, done: true };
}

/** Slope of a^x divided by its height: the same number at every point. */
export const ratio = (a: number): number => Math.log(a);
export type HeightGuess = '' | 'same' | 'four' | 'sixteen';
export function heightReply(g: HeightGuess, reached: boolean): { text: string; done: boolean } {
  if (!g) return { text: 'בחרו ניחוש, ואז גררו את הנקודה לגובה $4$.', done: false };
  const said = { same: 'ניחשתם שהשיפוע יישאר $0.69$.', four: 'ניחשתם שהשיפוע יגדל פי $4$.', sixteen: 'ניחשתם שהשיפוע יגדל פי $16$.' }[g];
  if (!reached) return { text: `${said} גררו את הנקודה לגובה $4$ ובדקו.`, done: false };
  return { text: `${said} ${{ same: 'בגובה $4$ הוא $2.77$. הגרף נעשה תלול יותר ככל שעולים. מה שנשאר $0.69$ הוא העמודה השלישית, השיפוע חלקי הגובה.', four: 'בגובה $4$ הוא $2.77$, וזה $4\\cdot0.69$. הגובה גדל פי $4$, והשיפוע יחד איתו. לכן העמודה השלישית לא זזה.', sixteen: 'הוא גדל פחות: בגובה $4$ השיפוע $2.77$, רק פי $4$. בדיוק כמו הגובה. לכן העמודה השלישית לא זזה.' }[g]}`, done: true };
}
export type BaseGuess = '' | 'up' | 'same' | 'down';
export function baseReply(g: BaseGuess, reached: boolean): { text: string; done: boolean } {
  if (!g) return { text: 'בחרו ניחוש, ואז הזיזו את הבסיס ל $3$.', done: false };
  const said = { up: 'ניחשתם ש $k$ יגדל.', same: 'ניחשתם ש $k$ לא ישתנה.', down: 'ניחשתם ש $k$ יקטן.' }[g];
  if (!reached) return { text: `${said} הביאו את הבסיס ל $3$ ובדקו.`, done: false };
  return { text: `${said} ${{ up: 'בבסיס $3$ הוא $1.099$ במקום $0.693$. מי שנכפל ב $3$ בכל צעד גדל מהר יותר ביחס לגודלו.', same: 'לאורך גרף אחד הוא באמת לא משתנה. אבל כשמחליפים בסיס מחליפים גרף: בבסיס $3$ יוצא $1.099$ במקום $0.693$.', down: 'הוא דווקא גדל, מ $0.693$ ל $1.099$. הגובה נכפל ב $3$ בכל צעד במקום ב $2$, ולכן הגרף תלול יותר גם ביחס לגובהו.' }[g]}`, done: true };
}

export const FOUND = 0.0005;
export type MeetGuess = '' | '2.3' | '2.5' | '2.7';
export function meetReply(g: MeetGuess, a: number): { text: string; done: boolean } {
  const k = ratio(a); const found = Math.abs(k - 1) < FOUND;
  const said = g && `ניחשתם $${g}$. שם היחס הוא $${fmt(ratio(Number(g)), 3)}$, ${{ '2.3': 'עוד רחוק מ $1$.', '2.5': 'קצת פחות מ $1$. המספר $1$ קרוב יותר ל $1.099$ מאשר ל $0.693$, ולכן הבסיס קרוב יותר ל $3$.', '2.7': 'כמעט $1$.' }[g]} `;
  if (found) return { text: `${said}מצאתם: בבסיס $${fmt(a, 3)}$ השיפוע שווה לגובה. חזרו לטבלה של הבנק. בחישוב בכל שנייה היה שם $2.7183$.`, done: true };
  return { text: `${said}${g ? '' : 'בחרו ניחוש. '}${k < 1 ? `עכשיו היחס ${fmt(k, 4) === '1' ? 'קצת פחות מ $1$' : `הוא $${fmt(k, 4)}$, פחות מ $1$`}. הגדילו את הבסיס.` : `עכשיו היחס הוא $${fmt(k, 4)}$, יותר מ $1$. הקטינו את הבסיס.`}`, done: false };
}

/** Walk with straight steps: at the start of each step the slope is set to the height. */
export const walk = (n: number): { x: number; y: number }[] => Array.from({ length: n + 1 }, (_, k) => ({ x: k / n, y: (1 + 1 / n) ** k }));
export type WalkGuess = '' | 'below' | 'on' | 'above';
export function walkReply(g: WalkGuess, n: number, k: number): { text: string; done: boolean } {
  if (!g) return { text: 'בחרו ניחוש, ואז התקדמו צעד אחר צעד.', done: false };
  const said = { below: 'ניחשתם שנסיים מתחת לעקומה.', on: 'ניחשתם שנסיים בדיוק על העקומה.', above: 'ניחשתם שנסיים מעל העקומה.' }[g];
  if (k < n) return { text: `${said} המשיכו עד $x=1$.`, done: false };
  const gap = `הגענו ל $${fmt(yearEnd(n), 3)}$, והעקומה ב $${fmt(Math.E, 3)}$.`;
  return { text: `${said} ${gap} ${{ below: 'זה קורה כי בתוך כל צעד השיפוע שלנו קפוא, ושל העקומה ממשיך לגדול.', on: 'חסר קצת. בתוך צעד השיפוע שלנו קפוא, ושל העקומה ממשיך לגדול. ככל שהצעדים קצרים יותר, חסר פחות.', above: 'יצא הפוך: בתוך צעד השיפוע שלנו קפוא, ושל העקומה ממשיך לגדול. לכן אנחנו מפגרים אחריה.' }[g]}`, done: true };
}

/** Horizontal distance from the point to where the tangent of e^{cx} meets the axis: height / slope. */
export const reach = (c: number): number => 1 / c;
export type ReachGuess = '' | 'more' | 'same' | 'less';
export function reachReply(g: ReachGuess, moved: boolean): { text: string; done: boolean } {
  if (!g) return { text: 'בחרו ניחוש, ואז גררו את הנקודה למעלה ולמטה.', done: false };
  const said = { more: 'ניחשתם שהמרחק יגדל.', same: 'ניחשתם שהמרחק לא ישתנה.', less: 'ניחשתם שהמרחק יקטן.' }[g];
  if (!moved) return { text: `${said} גררו את הנקודה הרבה למעלה ובדקו.`, done: false };
  return { text: `${said} ${{ more: 'הגובה באמת גדל, אבל המשיק נעשה תלול יותר באותה מידה. המרחק נשאר $1$.', same: 'הוא נשאר $1$ בכל מקום. הגובה גדל, והשיפוע גדל יחד איתו באותה מידה.', less: 'המשיק באמת נעשה תלול יותר, אבל גם הגובה שצריך לרדת גדל באותה מידה. המרחק נשאר $1$.' }[g]}`, done: true };
}
export type DoubleGuess = '' | 'half' | 'one' | 'two' | 'show';
export function doubleReply(g: DoubleGuess): { text: string; done: boolean } {
  if (!g) return { text: 'נחשו קודם. המשיק יופיע אחרי הניחוש.', done: false };
  return { text: { half: 'ניחשתם $\\frac12$, וזה המרחק. השיפוע הוא פעמיים הגובה, ולכן יורדים את כל הגובה בחצי מהדרך.', one: 'ניחשתם $1$. זה היה נכון אילו השיפוע היה שווה לגובה. כאן השיפוע הוא פעמיים הגובה, ולכן מספיק חצי מהדרך: $\\frac12$.', two: 'ניחשתם $2$. ה $2$ באמת משפיע, אבל הפוך: הוא מכפיל את השיפוע. ירידה תלולה יותר מגיעה לציר מוקדם יותר, אחרי $\\frac12$.', show: 'המרחק הוא $\\frac12$. השיפוע הוא פעמיים הגובה, ולכן יורדים את כל הגובה בחצי מהדרך.' }[g], done: true };
}
