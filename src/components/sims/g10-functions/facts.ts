/** Lists of facts for FactGraph. A graph is given by its heights at x = -4, -2, 0, 2, 4, with straight pieces between them. */
export const XS = [-4, -2, 0, 2, 4];
export type FactSet = 'one' | 'two' | 'three';
export interface Fact { text: string; ok: (y: number[]) => boolean }
const rises = (y: number[], a: number, b: number) => y.slice(a, b + 1).every((v, i, s) => i === 0 || v > s[i - 1]!);
const falls = (y: number[], a: number, b: number) => y.slice(a, b + 1).every((v, i, s) => i === 0 || v < s[i - 1]!);
export const FACTS: Record<FactSet, { list: Fact[]; why: string; solution: number[] }> = {
  one: { solution: [-2, 0, 2, 4, 1], why: 'יש כמה גרפים מתאימים. לכולם מקסימום ב־$x=2$, וכולם חותכים את ציר $x$ ב־$x=-2$.', list: [
    { text: 'הגרף עובר ב־$(0,2)$', ok: (y) => y[2] === 2 }, { text: '$f(-2)=0$', ok: (y) => y[1] === 0 },
    { text: 'עולה כאשר $-4\\lt x\\lt2$', ok: (y) => rises(y, 0, 3) }, { text: 'יורדת כאשר $2\\lt x\\lt4$', ok: (y) => falls(y, 3, 4) }] },
  two: { solution: [-4, -3, -2, 0, 1], why: 'הפונקציה עולה כל הזמן, ובכל זאת שלילית ברוב התחום. עלייה וחיוביות הן שתי שאלות נפרדות.', list: [
    { text: 'עולה בכל התחום', ok: (y) => rises(y, 0, 4) }, { text: '$f(x)\\lt0$ כאשר $-4\\le x\\lt2$', ok: (y) => y.slice(0, 3).every((v) => v < 0) && y[3]! <= 0 }, { text: '$f(2)=0$', ok: (y) => y[3] === 0 }] },
  three: { solution: [4, 0, 3, 0, 4], why: 'הגרף נוגע בציר פעמיים בלי לחצות אותו. לכן ב־$x=\\pm2$ יש מינימום, וביניהם חייב להיות מקסימום.', list: [
    { text: 'שתי נקודות אפס בלבד: $x=-2$ ו־$x=2$', ok: (y) => y[1] === 0 && y[3] === 0 && y[0] !== 0 && y[2] !== 0 && y[4] !== 0 }, { text: '$f(x)\\ge0$ בכל התחום', ok: (y) => y.every((v) => v >= 0) }, { text: 'מקסימום מקומי ב־$(0,3)$', ok: (y) => y[2] === 3 && y[1]! < 3 && y[3]! < 3 }] },
};
