/** Numbers and replies of the idea page of g10-extremum/04-with-roots. */
import { answer, type Said } from '../answer';

/** A lifeguard: 20 m along the beach and 12 m out to sea, 5 m/s on sand and 3 m/s in water. y is what is left along the beach when they enter. */
export const ALONG = 20; export const OUT = 12;
export const swim = (y: number) => Math.hypot(OUT, y);
export const time = (y: number) => (ALONG - y) / 5 + swim(y) / 3;
export const RUNS = [0, 5, 11, 15, 20] as const;
export type SwimGuess = 'straight' | 'between' | 'full';
export const swimReply = (g: SwimGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את נקודת הכניסה למים.', go: 'עברו על כל נקודות הכניסה, מהתחלה ועד הסוף.',
  options: {
    straight: ['ניחשתם בקו ישר.', 'זו הדרך הקצרה ביותר, אבל כולה במים, ושם איטיים: $7.77$ שניות. מי שרץ קודם $11$ מטר מגיע אחרי $7.2$.'],
    between: ['ניחשתם לרוץ חלק מהדרך.', 'הזמן הקצר ביותר הוא $7.2$ שניות, אחרי ריצה של $11$ מטר. נשארת שחייה של $15$ מטר.'],
    full: ['ניחשתם לרוץ עד הסוף.', 'כך שוחים הכי מעט, $12$ מטר, ובכל זאת זה לוקח $8$ שניות. המטרים האחרונים על החול כמעט לא מקצרים את השחייה. עדיף לרוץ $11$ מטר ולהיכנס: $7.2$.'],
  },
});

/** Distance from A(2.5, 0) to the point of y = √x above x. */
export const A = 2.5;
export const d2 = (x: number) => (x - A) ** 2 + x;
export const d = (x: number) => Math.sqrt(d2(x));
export const SPOTS = [0, 1, 2, 2.5, 3, 4] as const;
export type NearGuess = 'above' | 'left' | 'start';
export const nearReply = (g: NearGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את הנקודה על הגרף.', go: 'הזיזו את הנקודה לאורך כל הגרף.',
  options: {
    above: ['ניחשתם בדיוק מעל $A$.', 'שם המרחק הוא $1.58$. הגרף משופע, ולכן כדאי לרדת בו קצת שמאלה: ב $x=2$ המרחק הוא $1.5$.'],
    left: ['ניחשתם קצת שמאלה.', 'ב $x=2$ המרחק הוא $1.5$, הקטן ביותר. גם ריבוע המרחק קטן ביותר שם, $2.25$.'],
    start: ['ניחשתם בתחילת הגרף.', 'שם הגרף הכי נמוך, אבל רחוק הצידה: המרחק $2.5$. ב $x=2$ הוא רק $1.5$.'],
  },
});
