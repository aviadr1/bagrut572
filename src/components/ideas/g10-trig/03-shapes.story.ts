/** Numbers and replies of the page "השטח שחזר" and its two moments. */
import { answer, type Said } from '../answer';

const D = Math.PI / 180;
/** Two sticks of fixed length. */
export const ARM = { base: 10, side: 6 } as const;
export const STOPS = [30, 60, 90, 120, 150] as const;
export const armHeight = (t: number): number => ARM.side * Math.sin(t * D);
export const armArea = (t: number): number => (ARM.base * armHeight(t)) / 2;
export type AreaGuess = 'grows' | 'turns' | 'shrinks';
export const areaReply = (g: AreaGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז פתחו את המקלות עד $150^\\circ$.', go: 'פתחו עד $150^\\circ$ ועקבו אחרי השטח.',
  options: {
    grows: ['ניחשתם שהשטח גדל כל הזמן.', 'עד $90^\\circ$ זה נכון. אחר כך קצה המקל מתחיל לרדת, והגובה יורד איתו. ב $150^\\circ$ חזרנו ל $15$.'],
    turns: ['ניחשתם שהשטח גדל ואז קטן.', 'המפנה הוא בדיוק ב $90^\\circ$, והירידה היא תמונת ראי של העלייה: $15$ ב $30^\\circ$ וגם ב $150^\\circ$.'],
    shrinks: ['ניחשתם שהשטח קטן כל הזמן.', 'המשולש באמת נעשה שטוח בסוף. אבל בהתחלה הקצה עולה, והשטח גדל מ $15$ עד $30$ לפני שהוא חוזר ל $15$.'],
  },
});

/** Triangle with AB=8, AC=10 and an angle of 60 degrees at A. Which height leads to BC? */
export type Corner = 'A' | 'B' | 'C';
export const TRI = { A: { x: 0, y: 0 }, B: { x: 4, y: 4 * Math.sqrt(3) }, C: { x: 10, y: 0 } } as const;
type Pt = { x: number; y: number };
const foot = (p: Pt, a: Pt, b: Pt): Pt => { const t = ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / ((b.x - a.x) ** 2 + (b.y - a.y) ** 2); return { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) }; };
export const footOf = (k: Corner): Pt => (k === 'A' ? foot(TRI.A, TRI.B, TRI.C) : k === 'B' ? foot(TRI.B, TRI.A, TRI.C) : foot(TRI.C, TRI.A, TRI.B));
/** What is known, besides the right angle, in the small triangle that holds most of the data. */
export const KNOWN: Record<Corner, { data: string; count: number; result: string }> = {
  A: { data: 'רק היתר', count: 1, result: 'נתקעים' },
  B: { data: 'יתר $8$, זווית $60^\\circ$', count: 2, result: '$\\sqrt{84}$' },
  C: { data: 'יתר $10$, זווית $60^\\circ$', count: 2, result: '$\\sqrt{84}$' },
};
export const cutReply = (g: Corner | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז נסו את שלושת הגבהים.', go: 'נסו את כל שלושת הגבהים ובדקו מה ידוע בכל משולש קטן.',
  options: {
    A: ['ניחשתם את הגובה מ $A$.', 'הוא יוצא מהקודקוד של הזווית הידועה וחותך אותה. בכל חלק נשאר רק יתר, וזה לא מספיק. שני האחרים מובילים אל $BC$.'],
    B: ['ניחשתם את הגובה מ $B$.', 'דווקא הוא עובד: $60^\\circ$ נשארת שלמה ליד היתר $8$. הגובה שנתקע הוא מ $A$, כי הוא חותך את הזווית הידועה.'],
    C: ['ניחשתם את הגובה מ $C$.', 'גם הוא עובד: $60^\\circ$ נשארת שלמה ליד היתר $10$, והתוצאה זהה לזו שמ $B$. נתקעים רק מ $A$, שם הזווית נחתכת.'],
  },
});
