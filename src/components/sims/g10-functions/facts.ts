import wording from '../../../data/sim-copy/FactGraph.json' with { type: 'json' };
/** Lists of facts for FactGraph. A graph is given by its heights at x = -4, -2, 0, 2, 4, with straight pieces between them. */
export const XS = [-4, -2, 0, 2, 4];
export type FactSet = 'one' | 'two' | 'three';
export interface Fact { text: string; ok: (y: number[]) => boolean }
const rises = (y: number[], a: number, b: number) => y.slice(a, b + 1).every((v, i, s) => i === 0 || v > s[i - 1]!);
const falls = (y: number[], a: number, b: number) => y.slice(a, b + 1).every((v, i, s) => i === 0 || v < s[i - 1]!);
export const FACTS: Record<FactSet, { list: Fact[]; why: string; solution: number[] }> = {
  one: { solution: [-2, 0, 2, 4, 1], why: wording.goals.one1.why, list: [
    { text: wording.tasks.list1.text, ok: (y) => y[2] === 2 }, { text: wording.tasks.list2.text, ok: (y) => y[1] === 0 },
    { text: wording.tasks.list3.text, ok: (y) => rises(y, 0, 3) }, { text: wording.tasks.list4.text, ok: (y) => falls(y, 3, 4) }] },
  two: { solution: [-4, -3, -2, 0, 1], why: wording.goals.two1.why, list: [
    { text: wording.tasks.list5.text, ok: (y) => rises(y, 0, 4) }, { text: wording.tasks.list6.text, ok: (y) => y.slice(0, 3).every((v) => v < 0) && y[3]! <= 0 }, { text: wording.tasks.list7.text, ok: (y) => y[3] === 0 }] },
  three: { solution: [4, 0, 3, 0, 4], why: wording.goals.three1.why, list: [
    { text: wording.tasks.list8.text, ok: (y) => y[1] === 0 && y[3] === 0 && y[0] !== 0 && y[2] !== 0 && y[4] !== 0 }, { text: wording.tasks.list9.text, ok: (y) => y.every((v) => v >= 0) }, { text: wording.tasks.list10.text, ok: (y) => y[2] === 3 && y[1]! < 3 && y[3]! < 3 }] },
};
