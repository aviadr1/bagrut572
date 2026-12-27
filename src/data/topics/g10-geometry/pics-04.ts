import type { Figure, XY } from '../../interactive/types';
import { at, cross, foot, mid, pic, type Pts } from './geo.ts';

const O: XY = [0, 0];
/** Triangle with its three medians: D on BC, E on AC, F on AB, meeting at G. */
export const medians = (A: XY, B: XY, C: XY): Pts => ({ A, B, C, D: mid(B, C), E: mid(A, C), F: mid(A, B), G: cross(A, mid(B, C), B, mid(A, C)) });
/** Triangle with its three heights on the lines of the sides, meeting at H. */
export const heights = (A: XY, B: XY, C: XY): Pts => ({ A, B, C, D: foot(A, B, C), E: foot(B, A, C), F: foot(C, A, B), H: cross(A, foot(A, B, C), B, foot(B, A, C)) });
const A1: XY = [3, 6], C1: XY = [10, 0], M1 = mid(O, C1);
const two = medians([2.5, 6.5], O, [10, 0]);
const ob: Pts = (() => { const B: XY = [4, 0], C: XY = [9, 0], A: XY = [1.5, 3.6]; return { A, B, C, D: [1.5, 0] }; })();
const obH = heights([3.6, 2.6], O, [9, 0]);

export const PICS_04: Record<string, Figure> = {
  'median-area': pic('משולש ABC, התיכון AM והגובה AH', { A: A1, B: O, C: C1, M: M1, H: [3, 0] }, { poly: ['ABM2', 'AMC3'], seg: ['AH5-'], right: ['AHM'], tick: ['BM MC'], name: { H: 270 } }),
  'on-median': pic('משולש ABC, התיכון AM ונקודה P עליו. PB ו־PC מחוברים', { A: A1, B: O, C: C1, M: M1, P: at(A1, M1, 0.55) }, { poly: ['ABP2', 'APC3'], seg: ['PM5', 'BC1'], tick: ['BM MC'] }),
  'ratio-area': pic('משולש ABC. D על BC, BD הוא 3 ו־DC הוא 5', { A: [4.5, 5], B: O, C: [8, 0], D: [3, 0] }, { poly: ['ABD2', 'ADC3'], len: ['BD=3', 'DC=5'] }),
  'medians': pic('משולש ABC ושלושת התיכונים, שנפגשים ב־G', two, { poly: ['ABC'], seg: ['AD', 'BE3', 'CF4'], tick: ['BD DC'] }),
  'med-proof': pic('התיכונים BE ו־CF נפגשים ב־G. K אמצע BG ו־L אמצע CG. המרובע FELK מודגש', { ...(({ D: _, ...q }) => q)(two), K: mid(O, two.G!), L: mid([10, 0], two.G!) }, { poly: ['ABC', 'FELK3'], seg: ['BE5', 'CF5'] }),
  'med-num': pic('משולש ABC והתיכון AD. G על התיכון. AG הוא 8 ו־GD הוא 4', (() => { const D: XY = [6, 0], A: XY = [3, Math.sqrt(135)]; return { A, B: O, C: [12, 0], D, G: at(A, D, 2 / 3) }; })(), { poly: ['ABC'], seg: ['AD', 'BG3-', 'CG3-'], len: ['AG=8', 'GD=4'] }),
  'h-out': pic('משולש ABC עם זווית קהה ב־B. הגובה מ־A פוגש את המשך BC בנקודה D מחוץ למשולש', ob, { poly: ['ABC'], seg: ['AD', 'DB5-'], right: ['ADB'] }),
  'h-acute': pic('משולש חד זווית ושלושת הגבהים, שנפגשים בתוכו', heights([3.4, 6.4], O, [9, 0]), { poly: ['ABC'], seg: ['AD', 'BE3', 'CF4'], right: ['ADC', 'BEC', 'CFB'], name: { H: 60 } }),
  'h-right': pic('משולש ישר זווית ב־A. שניים מהגבהים הם הניצבים, ושלושתם נפגשים ב־A', { A: [3.24, 4.32], B: O, C: [9, 0], D: [3.24, 0] }, { poly: ['ABC'], seg: ['AD', 'AB3', 'AC4'], right: ['BAC', 'ADC'] }),
  'h-obtuse': pic('משולש קהה זווית ב־A. המשכי הגבהים נפגשים מעל המשולש ב־H', obH, { poly: ['ABC'], seg: ['HD2-', 'HB3-', 'HC4-', 'AE5-', 'AF5-'], right: ['ADC', 'BEC', 'CFB'] }),
  'h-axes': pic('A(2,6), B(0,0), C(8,0). הגובה מ־A והגובה מ־B נפגשים ב־H(2,2)', { A: [2, 6], B: O, C: [8, 0], E: [4, 4], D: [2, 0], H: [2, 2] }, { poly: ['ABC'], seg: ['AD', 'BE3'], right: ['BEC', 'ADC'], name: { B: 225, H: 0, D: 270 } }, { x: [-1.6, 9.4], y: [-1.6, 7.4] }),
  'g-axes': pic('A(1,6), B(-1,0), C(9,0). M אמצע BC ו־G על התיכון AM', { A: [1, 6], B: [-1, 0], C: [9, 0], M: [4, 0], G: [3, 2] }, { poly: ['ABC'], seg: ['AM', 'BG3-', 'CG3-'], name: { M: 270, B: 250, C: 290 } }, { x: [-2.4, 10.4], y: [-1.6, 7.2] }),
  'h-similar': pic('משולש ABC עם הגבהים AD ו־BE שנפגשים ב־H', (({ F: _, ...q }) => q)(heights([4, 8], O, [10, 0])), { poly: ['ABC', 'AHE3', 'BCE2'], seg: ['AD', 'BE3'], right: ['ADC', 'BEC'] }),
};
