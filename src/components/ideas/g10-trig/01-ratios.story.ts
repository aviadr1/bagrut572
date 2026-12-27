/** Numbers and replies of the page "כמה מעלות יש ברחוב הכי תלול". */
import { answer, type Said } from '../answer';

const D = Math.PI / 180;
export const tanDeg = (deg: number): number => Math.tan(deg * D);
/** The angle whose rise over distance is r, in degrees. */
export const angleOf = (r: number): number => Math.atan(r) / D;

/** Baldwin Street: 1 up for every 2.86 along the ground. */
export const STREET = 1 / 2.86;
export const WALKS = [2, 4, 6, 8, 10] as const;
export const rise = (d: number): number => d * STREET;
export type WalkGuess = 'up' | 'same' | 'down';
export const walkReply = (g: WalkGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז התקדמו עד $10$ מטרים.', go: 'התקדמו עד $10$ מטרים ועקבו אחרי המספר המודגש.',
  options: {
    up: ['ניחשתם שיגדל פי $5$.', 'העלייה באמת גדלה פי $5$, מ־$0.70$ ל־$3.50$. אבל גם המרחק גדל פי $5$, ולכן המנה נשארה $0.35$.'],
    same: ['ניחשתם שלא ישתנה.', 'שני האורכים גדלו פי $5$, וה־$5$ מצטמצם מהשבר. המנה נשארה $0.35$ לאורך כל הדרך.'],
    down: ['ניחשתם שיקטן.', 'המרחק שבמכנה גדל, אבל העלייה שבמונה גדלה יחד איתו, פי אותו מספר. המנה נשארה $0.35$.'],
  },
});

export const ANGLES = [5, 10, 19, 30, 45] as const;
export type PercentGuess = 'a35' | 'a31' | 'a19';
export const percentReply = (g: PercentGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז חפשו את הזווית שבה עולים $35$ מטרים.', go: 'חפשו את הזווית השלמה שבה העלייה הכי קרובה ל־$35$ מטרים.',
  options: {
    a35: ['ניחשתם $35^\\circ$.', 'אחוז הוא לא מעלה. ב־$35^\\circ$ עולים כבר $70$ מטרים על כל $100$. עלייה של $35$ מטרים מתקבלת בערך ב־$19^\\circ$.'],
    a31: ['ניחשתם בערך $31^\\circ$.', 'זה $35\\%$ מתוך $90^\\circ$. אבל $100\\%$ הם לא קיר זקוף: עולים $100$ על $100$, וזה $45^\\circ$. ל־$35\\%$ מתאימות בערך $19^\\circ$.'],
    a19: ['ניחשתם בערך $19^\\circ$.', 'ב־$19^\\circ$ עולים $34.4$ מטרים על כל $100$, וב־$20^\\circ$ כבר $36.4$. הזווית נמצאת ביניהן, קרוב יותר ל־$19^\\circ$.'],
  },
});

/** A ramp to a door 60 cm above the ground; the guideline is at most 1 up for 12 along. */
export const DOOR = 0.6;
export const RAMP = DOOR * 12;
export const RAMPS = [1.2, 2.4, 4.8, 7.2] as const;
export type RampGuess = 'm1' | 'm3' | 'm7';
export const rampReply = (g: RampGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז האריכו את הרמפה.', go: 'האריכו את הרמפה עד שהשיפוע מותר.',
  options: {
    m1: ['ניחשתם מטר וחצי בערך.', 'רמפה כזאת עולה בזווית של בערך $22^\\circ$, יותר מהרחוב התלול בעולם. צריך $7.2$ מטרים.'],
    m3: ['ניחשתם $3$ מטרים בערך.', 'על $3$ מטרים היחס הוא $\\frac{0.6}3=0.2$, יותר מפי שניים מהמותר. צריך $7.2$ מטרים.'],
    m7: ['ניחשתם יותר מ־$7$ מטרים.', 'על כל יחידה של גובה צריך $12$ על הקרקע: $0.6\\cdot12=7.2$ מטרים. הזווית היא פחות מ־$5^\\circ$.'],
  },
});
