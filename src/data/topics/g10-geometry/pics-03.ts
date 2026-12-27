import type { Figure, XY } from '../../interactive/types';
import { apex, at, cross, pic, type Pts } from './geo.ts';

const O: XY = [0, 0];
const move = (p: Pts, dx: number, dy = 0): Pts => Object.fromEntries(Object.entries(p).map(([k, [x, y]]) => [k, [x + dx, y + dy]]));
/** Triangle ABC from its sides, AB on the ground. */
export const sides = (ab: number, ac: number, bc: number): Pts => ({ A: O, B: [ab, 0], C: apex(ab, ac, bc) });
export const as = (p: Pts, names: string): Pts => Object.fromEntries(Object.values(p).map((v, i) => [names[i]!, v]));
/** Two triangles next to each other. */
export const duo = (a: Pts, b: Pts, gap: number, names = 'DEF'): Pts => ({ ...a, ...move(as(b, names), Math.max(...Object.values(a).map((q) => q[0])) + gap) });
/** Triangle with DE parallel to BC at the part t of AB. */
export const nest = (A: XY, w: number, t: number): Pts => ({ A, B: O, C: [w, 0], D: at(A, O, t), E: at(A, [w, 0], t) });
/** Trapezoid with its diagonals, bases a above and b below. */
export const crossTrap = (a: number, b: number, h: number, x: number): Pts => { const A: XY = [x, h], B: XY = [x + a, h], C: XY = [b, 0]; return { A, B, C, D: O, O: cross(A, C, B, O) }; };
/** Names of two triangles on one line, under the line so that they do not meet. */
export const LOW = { A: 250, B: 250, D: 255, E: 290 };
const hyp: Pts = { A: O, B: [13, 0], D: [4, 0], C: [4, 6] };
const T: XY = [4, 8], sq = 4.8, L = (y: number): XY => at(O, T, y / 8), Rr = (y: number): XY => at([12, 0], T, y / 8);
const s1 = sides(6, 5, 4.4), s2 = sides(9, 7.5, 6.6);

export const PICS_03: Record<string, Figure> = {
  'not-sim': pic('משולש שצלעותיו 4, 6 ו־8, ולידו משולש שצלעותיו 6, 8 ו־10', duo(sides(8, 4, 6), sides(10, 6, 8), 2.6), { poly: ['ABC', 'DEF3'], len: ['AB=8', 'AC=4', 'BC=6', 'DE3=10', 'DF3=6', 'EF3=8'], mute: 'ABCDEF' }),
  'sim-pair': pic('משולש ABC שצלעותיו 4, 5 ו־6, ולידו משולש DEF גדול יותר באותה צורה', duo(sides(6, 5, 4), sides(9, 7.5, 6), 2), { poly: ['ABC', 'DEF3'], len: ['AB=6', 'AC=5', 'BC=4', 'DE3=9'], name: LOW }),
  nested: pic('משולש ABC וקטע DE שמקביל ל־BC', nest([3, 6], 9, 2 / 3), { poly: ['ABC'], seg: ['DE'], par: ['DE BC'], ang: ['ADE2=β', 'ABC2=β'] }),
  hourglass: pic('קטעים AB ו־CD מקבילים. AD ו־BC נחתכים ב־O', (() => { const A: XY = [2, 5], B: XY = [6, 5], C: XY = [0.5, -1], D: XY = [8.5, -1]; return { A, B, C, D, O: cross(A, D, B, C) }; })(), { seg: ['AB1', 'CD1', 'AD2', 'BC3'], par: ['AB CD'] }),
  'hyp-height': pic('משולש ישר זווית ABC, הזווית הישרה ב־C, והגובה CD ליתר. AD הוא 4 ו־DB הוא 9', hyp, { poly: ['ABC'], seg: ['CD'], right: ['ACB', 'CDB'], len: ['AD=4', 'DB=9'] }),
  anti: pic('משולש ABC. AB הוא 12 ו־AC הוא 8. D על AB במרחק 4 מ־A, ו־E על AC במרחק 6 מ־A', (() => { const A: XY = O, B: XY = [12, 0], C: XY = [8 * Math.cos(0.9), 8 * Math.sin(0.9)]; return { A, B, C, D: [4, 0], E: at(A, C, 6 / 8) }; })(), { poly: ['ABC'], seg: ['DE'], len: ['AD=4', 'AE=6'] }),
  'sim-heights': pic('שני משולשים דומים, ובכל אחד הגובה מהקודקוד העליון', { ...duo(s1, s2, 2), H: [s1.C![0], 0], K: [8 + s2.C![0], 0] }, { poly: ['ABC', 'DEF3'], seg: ['CH2-', 'FK2-'], right: ['CHB', 'FKE'], name: { ...LOW, H: 270, K: 270 } }),
  'square-in': pic('משולש ABC שבסיסו 12 וגובהו 8, ובתוכו ריבוע שצלעו על הבסיס', { A: T, B: O, C: [12, 0], P: L(sq), Q: Rr(sq), S: [Rr(sq)[0], 0], R: [L(sq)[0], 0], h: [4, 0], k: [4, sq] }, { poly: ['ABC', 'PQSR2'], seg: ['Ak5-'], right: ['AkQ'] }),
  tiles: pic('משולש שצלעותיו גדולות פי 3, מחולק לתשעה משולשים קטנים חופפים', (() => { const A: XY = [2.1, 5.4], B: XY = O, C: XY = [9, 0]; const g = (i: number, j: number): XY => at(at(A, B, i / 3), at(A, C, i / 3), i ? j / i : 0); return { A, B, C, a: g(1, 0), b: g(1, 1), c: g(2, 0), d: g(2, 1), e: g(2, 2), f: g(3, 1), g: g(3, 2) }; })(), { poly: ['ABC', 'Aab2'], seg: ['ce5', 'af5', 'bg5', 'cf5', 'eg5', 'ab5'] }),
  'rest-trap': pic('משולש ABC וקטע DE מקביל ל־BC. AD הוא שתי חמישיות מ־AB', nest([3.4, 6], 10, 0.4), { poly: ['DECB3', 'ADE2'], par: ['DE BC'] }),
  'share-height': pic('משולש ABC ונקודה D על BC. הגובה AH מקווקו', { A: [3, 5], B: O, C: [9, 0], D: [5, 0], H: [3, 0] }, { poly: ['ABD2', 'ADC3'], seg: ['AH5-'], right: ['AHD'], name: { H: 270 } }),
  'trap-diags': pic('טרפז ABCD שבסיסיו 6 ו־15, ואלכסוניו נחתכים ב־O', crossTrap(6, 15, 7, 3), { poly: ['ABCD', 'ABO2', 'CDO3'], seg: ['AC2', 'BD2'], par: ['AB DC'], len: ['AB=6', 'DC=15'] }),
  'axes-sim': pic('הנקודות A על ציר y בגובה 6 ו־B על ציר x ב־9. מהנקודה D(3,0) עולה אנך עד E על AB', { A: [0, 6], B: [9, 0], O, D: [3, 0], E: [3, 4] }, { poly: ['OBA', 'DBE2'], right: ['EDB'], name: { O: 225, A: 30, B: 45, D: 225, E: 45 } }, { x: [-1.5, 10.5], y: [-1.5, 7.5] }),
};
