/** The topic opener: a stick and a tree in the same sunlight. */
import { answer, type Said } from '../answer';

export const STICK = 2;
export const TREE = 8;
/** Length of the shadow of something `height` tall when the sun is `sun` degrees above the ground. */
export const shadow = (height: number, sun: number): number => height / Math.tan((sun * Math.PI) / 180);
export const SUNS = [60, 50, 45, 40, 30] as const;
export type ShadowGuess = 'stick' | 'same' | 'tree';
export const shadowReply = (g: ShadowGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הורידו את השמש עד $30^\\circ$.', go: 'הורידו את השמש עד $30^\\circ$ והשוו בין שני היחסים.',
  options: {
    stick: ['ניחשתם שאצל המקל ישתנה יותר.', 'שני היחסים קטנו, מ $1.73$ ל $0.58$, אבל באותה מידה בדיוק. המקל והעץ יוצרים משולשים דומים, ולכן היחס שלהם שווה בכל רגע.'],
    same: ['ניחשתם שאצל שניהם אותו דבר.', 'קרני השמש פוגעות בשניהם באותה זווית, והמשולשים דומים. היחס יורד מ $1.73$ ל $0.58$, ותמיד זהה אצל שניהם.'],
    tree: ['ניחשתם שאצל העץ ישתנה יותר.', 'הצל של העץ באמת התארך ביותר מטרים. אבל גם הגובה שלו גדול פי ארבעה, והיחס נשאר בדיוק כמו אצל המקל: $0.58$ ב $30^\\circ$.'],
  },
});
