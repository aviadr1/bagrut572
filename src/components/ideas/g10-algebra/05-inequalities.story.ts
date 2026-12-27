/** Numbers and replies of the page "פי שניים מהר, פי שלושה רחוק". */
import { talk } from '../sequences/talk';

/** Driving-test rules of thumb (de.wikipedia, Anhalteweg), speed in km/h, metres. */
export const react = (v: number): number => (v / 10) * 3;
export const brake = (v: number): number => (v / 10) ** 2;
export const stop = (v: number): number => react(v) + brake(v);
export const SPEEDS = [30, 50, 100] as const; export const FREE = 40;
export type StopGuess = '80' | '130' | '160';
export const stopReply = talk<StopGuess>({
  start: 'בחרו ניחוש, ואז הגבירו את המהירות.',
  said: { '80': 'ניחשתם $80$ מטר.', '130': 'ניחשתם $130$ מטר.', '160': 'ניחשתם $160$ מטר.' },
  go: 'הגיעו ל־$100$ קמ״ש, ועקבו אחרי שני חלקי הדרך.',
  why: {
    '80': 'הדרך עד שלוחצים על הבלם באמת גדלה פי $2$, מ־$15$ ל־$30$. אבל דרך הבלימה גדלה פי $4$, מ־$25$ ל־$100$. יחד $130$.',
    '130': 'חלק אחד גדל פי $2$, מ־$15$ ל־$30$. החלק השני גדל פי $4$, מ־$25$ ל־$100$. לכן הסכום גדל ביותר מפי $3$.',
    '160': 'דרך הבלימה באמת גדלה פי $4$, מ־$25$ ל־$100$. אבל הדרך עד שלוחצים על הבלם גדלה רק פי $2$, מ־$15$ ל־$30$. יחד $130$.',
  },
});

export const LOW = 2; export const HIGH = 5; export const FACTORS = [2, 0, -1] as const;
export const sign = (k: number): string => (k > 0 ? '\\lt' : k < 0 ? '\\gt' : '=');
export type FlipGuess = 'same' | 'flip' | 'equal';
export const flipReply = talk<FlipGuess>({
  start: 'בחרו ניחוש, ואז הקטינו את הכופל עד מתחת לאפס.',
  said: { same: 'ניחשתם שהסדר נשמר.', flip: 'ניחשתם שהסדר מתהפך.', equal: 'ניחשתם שהם נעשים שווים.' },
  go: 'הקטינו את הכופל עד $-1$, ועקבו אחרי שני הקווים.',
  why: {
    same: 'כך זה בכל כופל חיובי. אבל כופל שלילי מעביר כל מספר לצד השני של האפס, והרחוק נשאר רחוק. לכן $-2\\gt-5$.',
    flip: 'המספר $5$ רחוק יותר מהאפס, ולכן גם $-5$ רחוק יותר, אבל לצד השני. הקווים מצטלבים, ו־$-2\\gt-5$.',
    equal: 'זה קורה בכופל $0$, בדיוק בדרך: שניהם $0$. אחרי האפס הם נפרדים שוב, בסדר הפוך, ו־$-2\\gt-5$.',
  },
});
