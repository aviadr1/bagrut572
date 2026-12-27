/** Numbers and replies of the opening idea page of g10-extremum. */
import { answer, type Said } from '../answer';

/** An orchard of 10 trees with 60 kg each. Every added tree costs each tree 2 kg. */
export const trees = (x: number) => 10 + x;
export const each = (x: number) => 60 - 2 * x;
export const total = (x: number) => trees(x) * each(x);
/** One more tree: its own yield, and what the trees that stand there lose together. */
export const brings = (x: number) => each(x + 1);
export const takes = (x: number) => 2 * trees(x);
export const ROWS = [0, 5, 10, 15, 20] as const;
export type TreeGuess = 'none' | 'ten' | 'many';
export const treeReply = (g: TreeGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הוסיפו עצים.', go: 'הוסיפו עצים עד $20$, ועקבו אחרי הסך הכול.',
  options: {
    none: ['ניחשתם שלא כדאי להוסיף.', 'נכון שכל עץ נפגע. אבל העץ הראשון שנוסף מביא $58$ ק״ג, וכל האחרים יחד מפסידים רק $20$. כדאי להמשיך עד $10$ עצים נוספים, ושם יש $800$ ק״ג.'],
    ten: ['ניחשתם בערך $10$.', 'שם הפרדס נותן $800$ ק״ג. העץ העשירי עוד הוסיף $2$ ק״ג לסך הכול, והעץ האחד־עשר כבר מוריד $2$.'],
    many: ['ניחשתם בערך $20$.', 'יש אז $30$ עצים, אבל כל אחד נותן רק $20$ ק״ג. יחד $600$, בדיוק כמו בהתחלה. באמצע הדרך, עם $10$ עצים נוספים, היו $800$.'],
  },
});
