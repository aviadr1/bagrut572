import { p, type P } from '../../../lib/plot/math';
/** Corners of a rectangle, from its lower left corner. */
export const rect = (x: number, y: number, w: number, h: number): P[] => [p(x, y), p(x + w, y), p(x + w, y + h), p(x, y + h)];
/** Shows a number with at most `d` decimals, for formulas in the replies and tables. */
export const short = (n: number, d = 2): string => String(Number(n.toFixed(d)));
