/** Numbers and replies of the page "גודל וזווית במספר אחד". */
import { rad } from '../../../lib/plot/math';
import { talk } from './talk';

/** Length of the sum of two arrows with this angle between them. */
export const sumLen = (a: number, b: number, deg: number): number => Math.sqrt(Math.max(0, a * a + b * b + 2 * a * b * Math.cos(rad(deg))));
/** Distance between the tips of the two arrows. */
export const gapLen = (a: number, b: number, deg: number): number => sumLen(a, b, 180 - deg);

export const SHIFTS = [0, 60, 90, 120, 180] as const;
export type WaveGuess = 'two' | 'one' | 'zero';
export const waveReply = (g: WaveGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז הזיזו את הגל השני ב־$120^\\circ$.',
  said: { two: 'ניחשתם $2$.', one: 'ניחשתם $1$.', zero: 'ניחשתם $0$.' }, go: 'הזיזו את הגל השני עד $120^\\circ$ ובדקו.',
  end: {
    two: 'כל גל באמת מגיע לגובה $1$, אבל לא באותו רגע. כשאחד בשיא, השני כבר ירד. לכן הסכום מגיע רק ל־$1$.',
    one: 'זה מה שיצא: $1$ ועוד $1$ הם $1$. כשגל אחד בשיא השני כבר מתחת לאפס, והוא מוריד את הסכום.',
    zero: 'ביטול מלא קורה ב־$180^\\circ$, כשגל אחד בשיא והשני בשפל. ב־$120^\\circ$ הביטול חלקי, ונשאר גל בגובה $1$.',
  },
});
export const BETWEEN = [0, 90, 180] as const;
export type SpinGuess = 'change' | 'same' | 'zero';
export const spinReply = (g: SpinGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז סובבו את החצים.',
  said: { change: 'ניחשתם שהאורך ישתנה.', same: 'ניחשתם שהאורך יישאר קבוע.', zero: 'ניחשתם שהאורך יתאפס בדרך.' }, go: 'סובבו לפחות חצי סיבוב ועקבו אחרי האורך.',
  end: {
    change: 'מה שמשתנה הוא הגובה, כלומר הגל עצמו. האורך לא משתנה, ובזווית של $90^\\circ$ הוא תמיד $5$. הזווית בין שני החצים קבועה, והם מסתובבים כגוף אחד.',
    same: 'בזווית של $90^\\circ$ הוא $5$ בכל רגע. הזווית בין שני החצים קבועה, ולכן כל המשולש מסתובב בלי להשתנות. רק הגובה עולה ויורד.',
    zero: 'הגובה באמת עובר באפס פעמיים בכל סיבוב. אבל שני החצים מסתובבים יחד והמשולש לא משתנה, ולכן האורך קבוע. בזווית של $90^\\circ$ הוא $5$.',
  },
});
export const VOLT = 230; export const GAPS = [60, 90, 120, 180] as const;
export type WireGuess = 'sum' | 'gap' | 'one';
export const wireReply = (g: WireGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז פתחו את הזווית עד $120^\\circ$.',
  said: { sum: 'ניחשתם $460$.', gap: 'ניחשתם $400$ בערך.', one: 'ניחשתם $230$.' }, go: 'פתחו את הזווית עד $120^\\circ$ ובדקו.',
  end: {
    sum: 'לשם מגיעים רק ב־$180^\\circ$, כשהחצים בכיוונים הפוכים. ב־$120^\\circ$ הקצוות קרובים יותר, במרחק $398$.',
    gap: 'המרחק הוא $398$. הוא גדול מ־$230$ כי הזווית גדולה מ־$60^\\circ$, וקטן מ־$460$ כי החצים לא לגמרי הפוכים.',
    one: 'זה אורך הסכום של שני החצים. כאן שאלנו על המרחק בין הקצוות, כלומר על ההפרש, והוא $398$.',
  },
});
