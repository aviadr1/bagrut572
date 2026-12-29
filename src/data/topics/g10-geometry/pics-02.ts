import type { Figure, XY } from '../../interactive/types';
import { apex, at, mid, pic, type Pts } from './geo.ts';

const O: XY = [0, 0];
/** Triangle with the midpoints M of AB and N of AC. */
const T = (A: XY, B: XY, C: XY): Pts => ({ A, B, C, M: mid(A, B), N: mid(A, C) });
const t1 = T([3.5, 6], O, [12, 0]), t2 = (() => { const A = apex(12, 8, 10); return { B: O, C: [12, 0] as XY, A, D: mid(O, A), E: mid(O, [12, 0]), F: mid(A, [12, 0]) }; })();
const c: Pts = { A: [3, 5], B: O, C: [9, 0] };
/** Trapezoid with bases AB above and DC below, midpoints M and N of the legs. */
export const trap = (a: number, b: number, h: number, x: number): Pts => { const A: XY = [x, h], B: XY = [x + a, h], C: XY = [b, 0]; return { A, B, C, D: O, M: mid(A, O), N: mid(B, C) }; };
const z = trap(6, 14, 5, 3), q: Pts = { A: [1.4, 5], B: [6.6, 6], C: [9, 1.4], D: O };
const four = (p: Pts): Pts => ({ ...p, K: mid(p.A!, p.B!), L: mid(p.B!, p.C!), M: mid(p.C!, p.D!), N: mid(p.D!, p.A!) });
const w: Pts = { A: [5, 6], B: O, C: [16, 0], D: [2.5, 3], E: [10.5, 3], F: [1.25, 1.5], G: [13.25, 1.5] };

export const PICS_02: Record<string, Figure> = {
  'mid-tri': pic('משולש ABC. M אמצע AB, N אמצע AC, והקטע MN מחבר אותם', t1, { poly: ['ABC'], seg: ['MN'], tick: ['AM MB', 'AN NC'], par: ['MN BC'] }),
  'mid-proof': pic('משולש ABC עם קטע האמצעים MN, שהוארך עד P כך ש NP שווה MN. מחובר גם PC', { ...t1, P: [t1.N![0] * 2 - t1.M![0], 3] }, { poly: ['ABC'], seg: ['MN', 'NP2-', 'PC3-', 'AP5-', 'MC5-'], tick: ['MN NP', 'AN NC'] }),
  'mid-inner': pic('משולש שצלעותיו 8, 10 ו 12, ובתוכו משולש שקודקודיו אמצעי הצלעות', t2, { poly: ['ABC', 'DEF2'] }),
  'conv-mid': pic('משולש ABC. M אמצע AB, ודרכה ישר מקביל ל BC שפוגש את AC ב N', { ...c, M: mid(c.A!, c.B!), N: mid(c.A!, c.C!) }, { poly: ['ABC'], seg: ['MN'], tick: ['AM MB'], par: ['MN BC'] }),
  'only-par': pic('קטע MN מקביל ל BC, קרוב לקודקוד A', { ...c, M: at(c.A!, c.B!, 0.3), N: at(c.A!, c.C!, 0.3) }, { poly: ['ABC'], seg: ['MN'], par: ['MN BC'] }),
  'only-half': pic('קטע MN שאורכו חצי מ BC, אבל הוא נטוי', { A: [2, 6], B: O, C: [8, 0], M: [1.8, 5.4], N: [5, 3] }, { poly: ['ABC'], seg: ['MN'], len: ['BC=8', '!MN=4'] }),
  'conv-right': pic('משולש ישר זווית ABC, הזווית הישרה ב C. M אמצע היתר, ו MD מאונך ל AC', { C: O, A: [7, 0], B: [0, 4.8], M: [3.5, 2.4], D: [3.5, 0] }, { poly: ['ABC'], seg: ['MD'], right: ['ACB', 'MDA'], tick: ['AM MB'] }),
  'trap-mid': pic('טרפז ABCD עם בסיסים 6 ו 14, וקטע האמצעים MN', z, { poly: ['ABCD'], seg: ['MN'], tick: ['AM MD', 'BN NC'], len: ['AB=6', 'DC=14', 'MN2=?'] }),
  'trap-diag': pic('אותו טרפז עם האלכסון AC שחותך את MN בנקודה P', { ...z, P: mid(z.A!, z.C!) }, { poly: ['ABCD'], seg: ['MP2', 'PN3', 'AC5-'], len: ['AB=6', 'DC=14', 'MP2=7', '!PN3=3'] }),
  'quad-mid': pic('מרובע ABCD, אמצעי צלעותיו K, L, M, N והאלכסון AC', four(q), { poly: ['ABCD', 'KLMN2'], seg: ['AC3-'] }),
  'two-rules': pic('משולש ABC. D ו E אמצעי הצלעות, ו F ו G אמצעי DB ו EC', w, { poly: ['ABC'], seg: ['DE2', 'FG3'], len: ['BC=16'] }),
  'rhomb-mid': pic('מעוין ABCD עם אלכסונים, והמרובע שיוצרים אמצעי הצלעות', four({ A: [0, 5], B: [12, 0], C: [0, -5], D: [-12, 0] }), { poly: ['ABCD', 'KLMN2'], seg: ['AC5-', 'BD5-'] }),
};
