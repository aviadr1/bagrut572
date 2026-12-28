/** Numbers and replies of the page "סדר בתוך מרובע עקום". */
import { p, rad, type P } from '../../../lib/plot/math';
import { answer } from '../answer';
import type { Said } from '../Story';
import activity from '../../../data/moments/g10-geometry/SquareInside.json' with { type: 'json' };

export type Quad = [P, P, P, P];
export const START: Quad = [p(-3, 1.5), p(1.5, 3), p(4, -0.5), p(-2, -2.5)];
export const middles = (q: Quad): Quad => q.map((a, i) => { const b = q[(i + 1) % 4]!; return p((a.x + b.x) / 2, (a.y + b.y) / 2); }) as Quad;
export const areaOf = (q: P[]): number => Math.abs(q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]!; return s + a.x * b.y - a.y * b.x; }, 0)) / 2;
/** All corners turn the same way, so the drawing stays a quadrilateral without a dent. */
export const convex = (q: Quad): boolean => q.every((a, i) => { const b = q[(i + 1) % 4]!, c = q[(i + 2) % 4]!; return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) < -0.8; });
export type ShapeGuess = 'any' | 'par' | 'rect';
export const SHAPES = ['any', 'par', 'rect'] as const;
export const shapeReply = (g: ShapeGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז גררו קודקודים.', go: 'גררו לפחות שלושה קודקודים שונים, והשוו בין הצלעות הנגדיות.',
  options: {
    any: ['ניחשתם צורה בלי סדר.', 'המרובע החיצוני באמת בלי סדר. בפנימי הצלעות הנגדיות נשארו שוות בכל גרירה, ולכן זו תמיד מקבילית.'],
    par: ['ניחשתם מקבילית.', 'כך יצא, בכל גרירה. הצלעות הנגדיות נשארו שוות גם כשהמרובע החיצוני התעוות.'],
    rect: ['ניחשתם מלבן.', 'הצלעות הנגדיות באמת שוות תמיד, אבל הפינות בדרך כלל נטויות. זו מקבילית, ורק לפעמים היא מלבן.'],
  },
});

/** A quadrilateral from its diagonals: lengths a and b, angle t between them. They do not halve each other. */
export const fromDiagonals = (a: number, b: number, t: number): Quad => {
  const c = Math.cos(rad(t)), s = Math.sin(rad(t)); return [p(-0.3 * a, 0), p(0.4 * b * c, 0.4 * b * s), p(0.7 * a, 0), p(-0.6 * b * c, -0.6 * b * s)];
};
export type Inner = 'square' | 'rect' | 'rhombus' | 'par';
export const inner = (a: number, b: number, t: number): Inner => (a === b ? (t === 90 ? 'square' : 'rhombus') : t === 90 ? 'rect' : 'par');
export const INNER: [Inner, string, string][] = activity.cases.map(({ id, text, summary }) => [id as Inner, text, summary]);
export type SquareGuess = 'only' | 'equal' | 'both';
export const SQUARES = ['only', 'equal', 'both'] as const;
export const squareReply = (g: SquareGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז שנו את האלכסונים.', go: 'חפשו מצב שבו הצורה הפנימית היא ריבוע.',
  options: {
    only: ['ניחשתם שהמרובע החיצוני חייב להיות ריבוע.', 'הנה ריבוע בפנים, והחיצוני אפילו לא מקבילית. מספיק שהאלכסונים שלו שווים ומאונכים.'],
    equal: ['ניחשתם שמספיק ששני האלכסונים שווים.', 'זה נותן ארבע צלעות שוות, כלומר מעוין. כדי שהפינות יהיו ישרות, האלכסונים צריכים להיות גם מאונכים.'],
    both: ['ניחשתם אלכסונים שווים ומאונכים.', 'כך יצא. האורך של האלכסונים קובע את הצלעות הפנימיות, והזווית ביניהם קובעת את הפינות.'],
  },
});
