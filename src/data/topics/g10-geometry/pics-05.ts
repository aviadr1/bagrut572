import type { Figure, XY } from '../../interactive/types';
import { apex, bis, circum, cross, foot, inner, mid, pic, polarAt, type Pts } from './geo.ts';

const O: XY = [0, 0];
/** Triangle from its sides, BC on the ground and A above. */
export const onBC = (bc: number, ab: number, ac: number): Pts => ({ B: O, C: [bc, 0], A: apex(bc, ab, ac) });
/** The perpendicular bisector of AC meets BC at D; E is the middle of AC. */
export const fold = (bc: number, ab: number, ac: number): Pts => { const t = onBC(bc, ab, ac), E = mid(t.A!, t.C!), d: XY = [E[0] - (t.C![1] - t.A![1]), E[1] + t.C![0] - t.A![0]]; return { ...t, E, D: cross(E, d, t.B!, t.C!) }; };
/** Meeting point of the perpendicular bisectors, with the middles of the sides. */
export const around = (A: XY, B: XY, C: XY): Pts => ({ A, B, C, O: circum(A, B, C), K: mid(A, B), L: mid(B, C) });
/** A point on the bisector of an angle at A, with its perpendiculars to both arms. */
export const arms = (open: number, r: number, arm = 9): Pts => { const A = O, B: XY = [arm, 0], C = polarAt(O, arm, open), P = polarAt(O, r, open / 2); return { A, B, C, P, D: foot(P, A, B), E: foot(P, A, C) }; };
const T4: Pts = (() => { const A: XY = [2, 7], C: XY = [12, 0]; return { A, B: O, C, H: [2, 0], D: bis(A, O, C), M: [6, 0], n: [6, 5.2], m: [6, -1] }; })();
const t67 = onBC(7, 6, 8), D67 = bis(t67.A!, t67.B!, t67.C!);

export const PICS_05: Record<string, Figure> = {
  'perp-many': pic('קטע AB, ושלוש נקודות P, Q ו R שמרחקן משני קצותיו שווה. כולן על ישר אחד', { A: O, B: [8, 0], P: [4, 6], Q: [4, 3], R: [4, -2.4], u: [4, 7], v: [4, -3.2] }, { seg: ['AB1', 'uv4-', 'PA2', 'PB2', 'QA3', 'QB3', 'RA5', 'RB5'], name: { P: 0, Q: 80, R: 320 } }),
  'perp-def': pic('קטע AB, האמצע M, ונקודה P על האנך האמצעי', { A: O, B: [8, 0], M: [4, 0], P: [4, 5], u: [4, 6.2], v: [4, -1.2] }, { seg: ['AB1', 'uv4-', 'PA2', 'PB2'], right: ['PMB'], tick: ['AM MB'], name: { P: 20, M: 300 } }),
  'perp-tri': pic('משולש ABC. האנך האמצעי של AC חותך את BC ב D. AD מחובר', fold(12, 7, 9), { poly: ['ABC'], seg: ['DE4-', 'AD2'], right: ['DEC'], tick: ['AE EC'] }),
  'perp-axes': pic('A(1,3), B(5,1), האמצע M(3,2) והאנך האמצעי שחותך את ציר x ב P(2,0)', { A: [1, 3], B: [5, 1], M: [3, 2], P: [2, 0], u: [4, 4], v: [1.6, -0.8] }, { seg: ['AB1', 'uv4-', 'PA2-', 'PB2-'], right: ['PMB'], name: { P: 160, M: 30, A: 150 } }, { x: [-1, 6.6], y: [-1, 4.6] }),
  circum: pic('משולש ABC. שני אנכים אמצעיים נפגשים ב O, שמחוברת לשלושת הקודקודים', around([3, 6.6], O, [9, 0]), { poly: ['ABC'], seg: ['OK4', 'OL4', 'OA2-', 'OB2-', 'OC2-'], right: ['OKB', 'OLC'] }),
  'circum-right': pic('משולש ישר זווית ABC, הזווית הישרה ב C. O אמצע היתר AB', { C: O, A: [0, 6], B: [8, 0], O: [4, 3] }, { poly: ['ABC'], seg: ['OC2-'], right: ['ACB'], tick: ['AO OB OC'] }),
  'circum-axes': pic('A(0,0), B(6,0), C(2,4). האנכים האמצעיים של AB ושל AC נפגשים ב O(3,1)', { A: O, B: [6, 0], C: [2, 4], O: [3, 1], K: [3, 0], L: [1, 2], u: [3, 4.4], v: [3, -0.9], w: [-0.6, 2.8], z: [5, 0] }, { poly: ['ABC'], seg: ['uv4-', 'wz4-', 'OA2', 'OB2', 'OC2'], name: { A: 225, K: 315, B: 45, L: 100, O: 30 } }, { x: [-1.4, 7], y: [-1, 5.2] }),
  'bis-dist': pic('זווית A, חוצה הזווית ועליו P. PD ו PE מאונכים לזרועות', arms(56, 7.6), { seg: ['AB1', 'AC1', 'AP4', 'PD2', 'PE2'], right: ['PDB', 'PEC'], eq: ['DAP PAE'] }),
  'inc-angles': pic('משולש ABC עם זווית של 40 מעלות ב A. חוצי הזוויות מ B ומ C נפגשים ב I', (() => { const C = polarAt(O, 7.6, 40), A = O, B: XY = [7, 0]; return { A, B, C, I: inner(A, B, C) }; })(), { poly: ['ABC'], seg: ['BI2', 'CI3'], ang: ['BAC=40°'], eq: ['ABI IBC', 'ACI ICB'] }),
  'inc-area': pic('משולש שצלעותיו 6, 8 ו 10, ונקודת המפגש I של חוצי הזוויות. I מחוברת לקודקודים', { A: [0, 6], B: O, C: [8, 0], I: [2, 2], k: [2, 0], l: [0, 2], m: foot([2, 2], [0, 6], [8, 0]) }, { poly: ['ABI2', 'BCI3', 'ACI4'], seg: ['Ik5-', 'Il5-', 'Im5-'], len: ['AB=6', 'BC=8', 'AC=10'] }),
  'bis-proof': pic('משולש ABC, חוצה הזווית AD, ושני אנכים מ D לצלעות AB ו AC', { ...t67, D: D67, E: foot(D67, t67.A!, t67.B!), F: foot(D67, t67.A!, t67.C!) }, { poly: ['ABD2', 'ADC3'], seg: ['DE5', 'DF5'], right: ['DEB', 'DFC'], tick: ['DE DF'] }),
  'bis-thm': pic('משולש ABC, AB הוא 6, AC הוא 8, וחוצה הזווית AD', { ...t67, D: D67 }, { poly: ['ABC'], seg: ['AD'], eq: ['BAD DAC'], len: ['AB=6', 'AC=8'] }),
  'four-lines': pic('משולש ABC, ומ A לצלע BC גובה, חוצה זווית ותיכון. דרך אמצע BC עובר גם אנך אמצעי', T4, { poly: ['ABC'], seg: ['AH3', 'AD2', 'AM5', 'nm4-'], right: ['AHB'], tick: ['BM MC'], name: { H: 270, D: 270, M: 315 } }),
  'right-bis': pic('משולש ישר זווית ABC, הזווית הישרה ב C. AC הוא 5 ו BC הוא 12. AD חוצה זווית, ומ D אנך ליתר', (() => { const C = O, A: XY = [0, 5], B: XY = [12, 0], D: XY = [10 / 3, 0]; return { A, B, C, D, E: foot(D, A, B) }; })(), { poly: ['ABC'], seg: ['AD2', 'DE3-'], right: ['ACB', 'DEB'], eq: ['CAD DAB'] }),
  'bis-axes': pic('A(0,6), B(8,0), O(0,0), וחוצה הזווית מ A שפוגש את ציר x ב D(3,0)', { A: [0, 6], B: [8, 0], O, D: [3, 0] }, { poly: ['OBA'], seg: ['AD'], eq: ['OAD DAB'], name: { O: 225, A: 30, B: 45, D: 315 } }, { x: [-1.5, 9.5], y: [-1.5, 7.2] }),
};
