/** Numbers and replies of the page "שני כוחות וגרף אחד". */
import { answer, type Said } from '../answer';

export const quotient = (x: number): number => Math.log(x) / x;
export type PowerGuess = 'epi' | 'pie' | 'same';
export const powerReply = (g: PowerGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז השוו את הגובה ב $e$ ואת הגובה ב $\\pi$.', go: 'עברו ב $e$ וגם ב $\\pi$, והשוו את הגבהים.',
  options: {
    epi: ['ניחשתם $e^\\pi$.', 'הגובה ב $e$ הוא $0.3679$, והגובה ב $\\pi$ הוא $0.3644$. ההפרש קטן, אבל $e$ היא הפסגה, ולכן $e^\\pi$ גדול יותר.'],
    pie: ['ניחשתם $\\pi^e$.', 'הבסיס שם באמת גדול יותר, אבל המעריך קטן יותר. הגובה ב $\\pi$ הוא $0.3644$, מתחת ל $0.3679$ שב $e$. לכן $e^\\pi$ גדול יותר.'],
    same: ['ניחשתם שהם שווים.', 'הם קרובים מאוד, אבל שוויון היה דורש אותו גובה. ב $e$ הגובה $0.3679$, וב $\\pi$ רק $0.3644$. לכן $e^\\pi$ גדול יותר.'],
  },
});

/** Drug in the blood when absorption and elimination have the same rate constant. */
export const blood = (t: number): number => t * Math.exp(-t);
/** Per unit of time: what comes in is what is left to absorb, what goes out is the amount itself. */
export const enters = (t: number): number => Math.exp(-t);
export type PeakGuess = 'start' | 'equal' | 'end';
export const peakReply = (g: PeakGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז קדמו את הזמן עד $t=3$.', go: 'קדמו את הזמן עד $t=3$, ושימו לב מתי הכמות מתחילה לרדת.',
  options: {
    start: ['ניחשתם שהשיא הוא כשהכניסה הכי מהירה.', 'הכניסה הכי מהירה ב $t=0$, ואז הדם עוד ריק. הכמות ממשיכה לגדול כל עוד נכנס יותר משיוצא. השיא הוא ב $t=1$, כשהקצבים שווים.'],
    equal: ['ניחשתם שהשיא הוא כשהכניסה והיציאה שוות.', 'לפני $t=1$ נכנס יותר, ואחריו יוצא יותר. ברגע השוויון הכמות מפסיקה לעלות ועוד לא התחילה לרדת.'],
    end: ['ניחשתם שהשיא הוא כשהכניסה נגמרת.', 'הכניסה אף פעם לא נגמרת לגמרי, היא רק נחלשת. כבר ב $t=1$ היציאה משיגה אותה, ומשם הכמות יורדת.'],
  },
});

/** Number of decimal digits, roughly: log10 of each side. */
export const digitsExp = (x: number): number => x * Math.LOG10E;
export const digitsPow = (x: number): number => 100 * Math.log10(x);
/** The exact count of digits, for the table. */
export const count = (log10: number): number => Math.floor(log10 + 1e-9) + 1;
export const CROSS = 647;
export type RaceGuess = 'power' | 'exp' | 'early';
export const raceReply = (g: RaceGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הגדילו את $x$ עד $1000$.', go: 'הגדילו את $x$ עד $1000$.',
  options: {
    power: ['ניחשתם ש $x^{100}$ מוביל תמיד.', `הוא מוביל זמן רב, אבל מתיישר. ליד $x=${CROSS}$ המעריכית עוברת אותו, וב $1000$ יש לה כבר בערך $134$ ספרות יותר.`],
    exp: ['ניחשתם ש $e^x$ עוברת רק ליד $650$.', `העקיפה היא ליד $x=${CROSS}$. עד אז החזקה מובילה, לפעמים ביותר ממאה וחמישים ספרות.`],
    early: ['ניחשתם ש $e^x$ עוברת כבר ליד $100$.', `ב $x=100$ לחזקה יש בערך $200$ ספרות ולמעריכית רק $44$. המעריכית באמת עוקפת, אבל רק ליד $x=${CROSS}$.`],
  },
});
