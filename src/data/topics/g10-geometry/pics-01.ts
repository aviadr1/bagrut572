import type { Figure, XY } from '../../interactive/types';
import { byAngles, mid, pic, polarAt } from './geo.ts';

const O: XY = [0, 0];
const [r1, r2, r3] = byAngles(52, 41);
// two parallels and a line across them at 65 degrees
const Q: XY = [0, 0], Pt: XY = polarAt(Q, 3.2, 65);
const cut: Record<string, XY> = { A: [-3.4, Pt[1]], B: [4.4, Pt[1]], C: [-3.4, 0], D: [4.4, 0], P: Pt, Q, E: polarAt(Q, 5.1, 65), F: polarAt(Q, -1.9, 65) };
const t6: XY[] = [[0, 0], [7, 0], byAngles(55, 65, 7)[2]];
const [e1, e2] = [O, [8, 0] as XY]; const eA = polarAt(e1, 4.4, 40), eD: XY = (() => { const k = (4.4 * Math.sin((35 * Math.PI) / 180)) / Math.sin((105 * Math.PI) / 180); return [k, 0]; })();
const sA: XY = O, sB: XY = [6, 0], sC = polarAt(O, 4, 50);
// side 6, angle 35 at A, BC = 4: two places on the ray
const h = 6 * Math.sin((35 * Math.PI) / 180), m = 6 * Math.cos((35 * Math.PI) / 180), w = Math.sqrt(16 - h * h); const S1 = polarAt(O, m - w, 35), S2 = polarAt(O, m + w, 35), sRay = polarAt(O, m + w + 1.2, 35);
const kA: XY = [0, 0], kC: XY = [8, 0], kB: XY = [2.6, 2.7], kD: XY = [2.6, -2.7];
const iso: XY[] = [[0, 5], [-3, 0], [3, 0]];
const pa: Record<string, XY> = { A: [0, 3.4], B: [7, 3.4], C: [5.6, 0], D: [-1.4, 0] };
const a = 2.2, b = 3.6, s = a + b, g = 1.6;

export const PICS_01: Record<string, Figure> = {
  'almost-right': pic('משולש ABC. הזווית ב־A היא 52 מעלות, ב־B היא 41 מעלות, והזווית ב־C נראית ישרה', { A: r1, B: r2, C: r3 }, { poly: ['ABC'], ang: ['BAC=52°', 'ABC=41°'] }),
  'vertical-angles': pic('שני ישרים נחתכים. ארבע הזוויות: אלפא, בטא, גמא וזווית נוספת', { a: [-4, -1.5], b: [4, 1.5], c: [-3, 2.2], d: [3, -2.2], o: O }, { seg: ['ab1', 'cd1'], ang: ['boc2=α', 'coa3=β', 'aod2=γ'] }),
  parallels: pic('שני ישרים מקבילים וישר שחותך אותם. מסומנות שלוש זוויות שוות ל־x: מתאימות ומתחלפות, וזווית y חד־צדדית', { a: cut.A!, b: cut.B!, c: cut.C!, d: cut.D!, p: cut.P!, q: Q, e: cut.E!, f: cut.F! },
    { seg: ['ab1', 'cd1', 'ef5'], par: ['ab cd'], ang: ['epb2=x', 'pqd2=x', 'apf2=x', 'bpq3=y'] }),
  'proof-65': pic('ישרים מקבילים AB ו־CD, והישר EF חותך אותם ב־P וב־Q. הזווית EPB היא 65 מעלות', cut, { seg: ['AB1', 'CD1', 'EF5'], par: ['AB CD'], ang: ['EPB=65°', 'CQE3=?'], name: { P: 135, Q: 300 } }),
  'z-shape': pic('קטעים AB ו־CD ואלכסון AD ביניהם. הזוויות BAD ו־ADC הן 48 מעלות', (() => { const A: XY = [0, 3.2], D: XY = polarAt(A, 3.2 / Math.sin((48 * Math.PI) / 180), -48); return { A, B: [5.4, 3.2] as XY, D, C: [D[0] - 5.4, 0] as XY }; })(), { seg: ['AB1', 'CD1', 'AD5'], ang: ['BAD=48°', 'ADC=48°'] }),
  'sum-180': pic('משולש ABC, ודרך A ישר מקביל ל־BC. ליד A שלוש זוויות: בטא, אלפא וגמא', { B: t6[0]!, C: t6[1]!, A: t6[2]!, p: [t6[2]![0] - 3.6, t6[2]![1]], q: [t6[2]![0] + 3.6, t6[2]![1]] }, { poly: ['ABC'], seg: ['pq5'], par: ['pq BC'], ang: ['ABC2=β', 'pAB2=β', 'ACB3=γ', 'qAC3=γ', 'BAC4=α'] }),
  exterior: pic('משולש ABC. הצלע BC מומשכת מעבר ל־C. הזוויות: 50 ב־B, 65 ב־A, ו־115 מחוץ ל־C', (() => { const k = byAngles(50, 65, 6); return { B: k[0], C: k[1], A: k[2], D: [9, 0] as XY }; })(), { poly: ['ABC'], seg: ['CD5'], ang: ['ABC=50°', 'BAC=65°', 'ACD3=115°'] }),
  'ext-example': pic('משולש ABC ונקודה D על BC. הזווית ב־B היא 40 מעלות, הזווית BAD היא 35 מעלות', { B: e1, C: e2, A: eA, D: eD }, { poly: ['ABC'], seg: ['AD'], ang: ['ABC=40°', 'BAD=35°', 'ADC3=?'] }),
  sas: pic('שתי צלעות באורך 6 ו־4 יוצאות מ־A בזווית 50 מעלות, והצלע השלישית מקווקוות', { A: sA, B: sB, C: sC }, { seg: ['AB1', 'AC1', 'BC2-'], ang: ['BAC=50°'], len: ['AB=6', 'AC=4'] }),
  ssa: pic('AB באורך 6, קרן מ־A בזווית 35 מעלות, ושתי נקודות על הקרן במרחק 4 מ־B', { A: O, B: [6, 0], c: S1, d: S2, r: sRay }, { seg: ['AB1', 'Ar5-', 'Bc2', 'Bd3'], ang: ['BAc4=35°'], len: ['AB=6', '!Bc2=4', 'Bd3=4'], text: [{ at: [S1[0] - 0.25, S1[1] + 0.42], text: 'C_1' }, { at: [S2[0] - 0.3, S2[1] + 0.45], text: 'C_2' }] }),
  bisecting: pic('הקטעים AB ו־CD נחתכים ב־O, אמצע של שניהם', { A: [-3.6, -1.4], B: [3.6, 1.4], C: [-2, 2.3], D: [2, -2.3], O }, { poly: ['AOC', 'BOD3'], tick: ['AO OB', 'CO OD'] }),
  'kite-diag': pic('מרובע ABCD והאלכסון AC. הצלעות AB ו־AD שוות, והצלעות BC ו־DC שוות', { A: kA, B: kB, C: kC, D: kD }, { poly: ['ABCD'], seg: ['AC'], tick: ['AB AD', 'BC DC'] }),
  pythagoras: pic('שני ריבועים שווים. בימני ארבעה משולשים ישרי זווית ושני ריבועים ריקים. בשמאלי אותם ארבעה משולשים בפינות וריבוע אחד ריק', {
    a: [0, 0], b: [s, 0], c: [s, s], d: [0, s], e: [a, 0], f: [s, a], g: [b, s], h: [0, b],
    i: [s + g, 0], j: [2 * s + g, 0], k: [2 * s + g, s], l: [s + g, s], m: [s + g + a, 0], n: [s + g + a, s], o: [s + g, a], p: [2 * s + g, a], q: [s + g + a, a],
  }, { poly: ['abcd5', 'aeh1', 'ebf1', 'fcg1', 'gdh1', 'ijkl5', 'mjq1', 'jpq1', 'oqn1', 'onl1'], text: [{ at: [s / 2, s / 2], text: 'c^2', tone: 2 }, { at: [s + g + a / 2, a / 2], text: 'a^2', tone: 2 }, { at: [s + g + a + b / 2, a + b / 2], text: 'b^2', tone: 2 }] }),
  'median-hyp': pic('מלבן ABDC. האלכסון BC הוא היתר של המשולש ABC, והאלכסון AD עובר דרך אמצעו M', { A: [0, 3.8], B: [0, 0], C: [6.4, 3.8], D: [6.4, 0], M: [3.2, 1.9] }, { poly: ['ABC'], seg: ['BD5-', 'DC5-', 'AM', 'MD5-'], right: ['BAC'], tick: ['AM BM MC'], name: { M: 270 } }),
  thirty: pic('משולש ישר זווית ABC עם זווית ישרה ב־C וזווית 30 מעלות ב־A. BC באורך 4', { A: O, C: [4 * Math.sqrt(3), 0], B: [4 * Math.sqrt(3), 4] }, { poly: ['ABC'], right: ['ACB'], ang: ['BAC=30°'], len: ['BC=4'] }),
  fold: pic('משולש שווה שוקיים ABC וקו מקווקו מ־A אל אמצע הבסיס D', { A: iso[0]!, B: iso[1]!, C: iso[2]!, D: O }, { poly: ['ABC'], seg: ['AD2-'], tick: ['AB AC', 'BD DC'], right: ['ADC'], eq: ['BAD DAC'] }),
  'iso-13': pic('משולש שווה שוקיים ABC. השוקיים 13, הבסיס 10, והגובה AD', { A: [0, 12], B: [-5, 0], C: [5, 0], D: O }, { poly: ['ABC'], seg: ['AD2-'], right: ['ADC'], len: ['AB=13', 'AC=13'] }),
  'para-diag': pic('מקבילית ABCD והאלכסון AC. מסומנים שני זוגות של זוויות מתחלפות', pa, { poly: ['ABCD'], seg: ['AC'], par: ['AB DC', 'AD BC'], eq: ['BAC ACD', 'DAC ACB'] }),
  'rhombus-16': pic('מעוין ABCD והאלכסונים שלו, 16 ו־12', { A: [-8, 0], B: [0, 6], C: [8, 0], D: [0, -6], O }, { poly: ['ABCD'], seg: ['AC', 'BD3'], right: ['BOC'], len: ['!AO=8', '!BO3=6'], name: { O: 225 } }),
  'iso-trap': pic('טרפז שווה שוקיים ושני האלכסונים השווים שלו', { A: [2, 3.4], B: [5.4, 3.4], C: [7.4, 0], D: [0, 0] }, { poly: ['ABCD'], seg: ['AC', 'BD'], par: ['AB DC'] }),
  'para-in-para': pic('מקבילית ABCD. E אמצע AB ו־F אמצע CD. המרובע AECF מודגש', { ...pa, E: mid(pa.A!, pa.B!), F: mid(pa.C!, pa.D!) }, { poly: ['ABCD', 'AECF2'], tick: ['AE EB DF FC'] }),
  'iso-de': pic('משולש שווה שוקיים ABC, והנקודות D ו־E על הבסיס BC כך ש־BD שווה CE', { A: [0, 6], B: [-8, 0], C: [8, 0], D: [-6, 0], E: [6, 0] }, { poly: ['ABC'], seg: ['AD', 'AE'], tick: ['AB AC', 'BD CE'] }),
};
