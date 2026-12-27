/** Numbers and replies of the page "הממוצע שאי אפשר להציל". */
import { talk } from '../sequences/talk';

export const WAY = 60; export const FIRST = 30; export const WANT = 60;
export const hours = (v: number): number => WAY / FIRST + WAY / v;
export const average = (v: number): number => (2 * WAY) / hours(v);
export const BACK = [60, 90, 300] as const;
export type BackGuess = '90' | '120' | 'never';
export const backReply = talk<BackGuess>({
  start: 'בחרו ניחוש, ואז חזרו מהר יותר ויותר.',
  said: { '90': 'ניחשתם $90$ קמ״ש.', '120': 'ניחשתם $120$ קמ״ש.', never: 'ניחשתם שאי אפשר.' },
  go: 'הגבירו עד $300$ קמ״ש, ועקבו אחרי הממוצע.',
  why: {
    '90': 'הממוצע של $30$ ו־$90$ הוא $60$, אבל נוסעים ב־$30$ הרבה יותר זמן. יוצא רק $45$. גם ב־$300$ לא מגיעים ל־$60$.',
    '120': 'גם $120$ לא מספיק: יוצא $48$. ההלוך לבדו לקח שעתיים, וזה כל הזמן שיש ל־$120$ ק״מ בממוצע $60$.',
    never: 'ההלוך לבדו לקח שעתיים, וזה כל הזמן שיש ל־$120$ ק״מ בממוצע $60$. אפילו ב־$300$ קמ״ש יוצא רק $54.5$.',
  },
});

export const top = (x: number): number => x * x - 4; export const bottom = (x: number): number => x - 2;
export const quotient = (x: number): number | null => (bottom(x) === 0 ? null : top(x) / bottom(x));
export const NEAR = [1.5, 2, 2.5] as const;
export type HoleGuess = 'four' | 'zero' | 'none';
export const holeReply = talk<HoleGuess>({
  start: 'בחרו ניחוש, ואז עברו עם $x$ דרך $2$.',
  said: { four: 'ניחשתם $4$.', zero: 'ניחשתם $0$.', none: 'ניחשתם שאין ערך.' },
  go: 'הזיזו את $x$ מ־$1.5$ עד $2.5$, ועקבו אחרי המונה והמכנה.',
  why: {
    four: 'זה הערך של $x+2$, והשבר באמת מתקרב אליו. אבל ב־$x=2$ בדיוק המכנה הוא $0$, ובאפס לא מחלקים. נשאר חור בגרף.',
    zero: 'המונה באמת $0$, אבל גם המכנה $0$. אי אפשר לחלק באפס, ולכן אין ערך ב־$x=2$. מסביב השבר דווקא קרוב ל־$4$.',
    none: 'ב־$x=2$ המכנה הוא $0$, ובאפס לא מחלקים. בכל מקום אחר השבר שווה ל־$x+2$, ולכן חסרה בישר נקודה אחת בלבד.',
  },
});
