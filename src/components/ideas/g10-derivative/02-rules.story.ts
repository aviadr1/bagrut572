/** Numbers and replies of the idea page of g10-derivative/02-rules. */
import { answer, type Said } from '../answer';

export const EDGE = 10;
/** Volume added to a cube of edge 10 when the edge grows by h: three layers, three bars, one corner. */
export const layers = (h: number) => 3 * EDGE * EDGE * h;
export const bars = (h: number) => 3 * EDGE * h * h;
export const corner = (h: number) => h ** 3;
export const more = (h: number) => layers(h) + bars(h) + corner(h);
export const CUBES = [2, 1, 0.5, 0.1] as const;
export type CubeGuess = 'tiny' | 'ten' | 'thirty';
export const cubeReply = (g: CubeGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הקטינו את התוספת.', go: 'הקטינו את התוספת עד $0.1$.',
  options: {
    tiny: ['ניחשתם $0.001$.', 'זה $0.1^3$, הפינה בלבד. רוב הנפח נוסף בשלוש שכבות שמכסות פאה שלמה, וכל אחת מהן מוסיפה $10$. יחד בערך $30.3$.'],
    ten: ['ניחשתם $10$.', 'זו שכבה אחת, $10\\cdot10\\cdot0.1$. אבל הקובייה גדלה בשלושה כיוונים, ולכן יש שלוש שכבות. יחד בערך $30.3$.'],
    thirty: ['ניחשתם $30$.', 'שלוש שכבות של $10\\cdot10\\cdot0.1$. המוטות והפינה מוסיפים עוד $0.301$ בלבד, ובתוספת קטנה יותר הם כמעט נעלמים.'],
  },
});

export const W = 8; export const H = 3;
export type SideGuess = 'width' | 'height' | 'same';
export const sideReply = (g: SideGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז האריכו כל צלע לבדה.', go: 'האריכו פעם רק את הרוחב ופעם רק את הגובה, ב־$1$.',
  options: {
    width: ['ניחשתם את הרוחב.', 'הרוחב אמנם הצלע הארוכה, אבל הרצועה שנוספת לו עומדת לאורך הגובה, ולכן אורכה רק $3$. הארכת הגובה מוסיפה רצועה באורך $8$.'],
    height: ['ניחשתם את הגובה.', 'הרצועה שנוספת למעלה נמתחת לכל הרוחב, ולכן אורכה $8$. הרצועה שמימין קצרה, $3$. מה שגדל הוא צלע אחת, ומה שקובע כמה מרוויחים הוא הצלע השנייה.'],
    same: ['ניחשתם שאין הבדל.', 'בהיקף באמת אין הבדל. בשטח יש: רצועה מימין מוסיפה $3$, ורצועה למעלה מוסיפה $8$.'],
  },
});

/** Turns of the second and of the third wheel, for t turns of the first. */
export const second = (t: number) => 2 * t;
export const third = (t: number) => 3 * second(t);
export type WheelGuess = 'three' | 'five' | 'six';
export const wheelReply = (g: WheelGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז סובבו את הגלגל הראשון.', go: 'סובבו את הגלגל הראשון סיבוב שלם.',
  options: {
    three: ['ניחשתם $3$.', 'זה הקצב של השלב האחרון בלבד. עד שהגלגל הראשון סיים סיבוב, האמצעי הספיק שניים, וכל אחד מהם נתן $3$. יחד $6$.'],
    five: ['ניחשתם $5$.', 'חיברתם $2$ ו־$3$. אבל ה־$3$ קורה בכל סיבוב של האמצעי, והוא מסתובב פעמיים. לכן $3+3=6$.'],
    six: ['ניחשתם $6$.', 'האמצעי מסתובב פעמיים, ובכל פעם השלישי מסתובב שלוש. הקצבים נכפלים: $2\\cdot3$.'],
  },
});
