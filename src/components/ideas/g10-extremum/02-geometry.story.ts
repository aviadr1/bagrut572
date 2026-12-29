/** Numbers and replies of the idea page of g10-extremum/02-geometry. */
import { answer, type Said } from '../answer';

export const ROPE = 20;
/** Width along the shore, and area, for a rope of 20 on three sides with depth x. */
export const shore = (x: number) => ROPE - 2 * x;
export const land = (x: number) => x * shore(x);
export const DEPTHS = [1, 3, 5, 7, 9] as const;
export type ShoreGuess = 'square' | 'wide' | 'deep';
export const shoreReply = (g: ShoreGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז שנו את העומק.', go: 'עברו על העומקים, מ $1$ ועד $9$.',
  options: {
    square: ['ניחשתם ריבוע.', 'ריבוע הוא הטוב ביותר כשהחבל מקיף את כל ארבע הצלעות. כאן לאורך החוף לא צריך חבל, ולכן כדאי להאריך את הצלע הזאת: $5$ על $10$ נותן $50$. בעומק $6.5$, קרוב לריבוע, יש רק $45.5$.'],
    wide: ['ניחשתם מלבן ארוך לאורך החוף.', 'הטוב ביותר הוא $5$ על $10$, שטח $50$. אבל יש גבול: בעומק $1$ החלקה ארוכה מאוד, $18$, והשטח רק $18$.'],
    deep: ['ניחשתם מלבן שנכנס עמוק לשטח.', 'כל מטר של עומק עולה שני מטרים של חבל, אחד בכל צד. בעומק $9$ נשארים רק $2$ מטרים לרוחב, והשטח $18$. הטוב ביותר הוא $5$ על $10$, עם $50$.'],
  },
});

export type Shape = '3' | '4' | '6' | '12' | 'circle';
export const SHAPES: readonly (readonly [Shape, string])[] = [['3', 'משולש'], ['4', 'ריבוע'], ['6', 'משושה'], ['12', '$12$ צלעות'], ['circle', 'עיגול']];
export const sides = (s: Shape) => (s === 'circle' ? 120 : Number(s));
/** Distance from the centre to a corner, and area, of a regular shape with perimeter 20. */
export const reach = (s: Shape) => (s === 'circle' ? ROPE / (2 * Math.PI) : ROPE / Number(s) / (2 * Math.sin(Math.PI / Number(s))));
export const areaOf = (s: Shape) => (s === 'circle' ? ROPE ** 2 / (4 * Math.PI) : ROPE ** 2 / (4 * Number(s) * Math.tan(Math.PI / Number(s))));
export type RoundGuess = 'same' | 'square' | 'circle';
export const roundReply = (g: RoundGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז עברו בין הצורות.', go: 'עברו על כל הצורות, מהמשולש עד העיגול.',
  options: {
    same: ['ניחשתם שאין הבדל.', 'ההיקף באמת שווה בכולן, אבל השטח לא: במשולש $19.25$, בריבוע $25$ ובעיגול $31.83$.'],
    square: ['ניחשתם ריבוע.', 'הוא הטוב ביותר מבין המלבנים, עם $25$. כשמותר יותר מארבע צלעות אפשר לעבור אותו: במשושה $28.87$, ובעיגול $31.83$.'],
    circle: ['ניחשתם עיגול.', 'בעיגול $31.83$, יותר מבכל צורה אחרת כאן. שימו לב שכבר ב $12$ צלעות מגיעים ל $31.1$: הרווח מכל צלע נוספת הולך וקטן.'],
  },
});
