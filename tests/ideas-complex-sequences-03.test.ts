import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { abs, geoTerm, mod, mul, p, sub, toP, type P } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex-sequences/03-roots-as-sequence.story';

const pow = (z: P, n: number): P => Array.from({ length: n }).reduce<P>((a) => mul(a, z), p(1, 0));
describe('the wheel that turns backwards', () => {
  it('between two pictures', () => { expect(s.SPEEDS.map((v) => Number(s.turned(v).toFixed(6)))).toEqual([15, 30, 43.5, 45, 46.5]); expect(s.SPEEDS.map(s.looks)).toEqual([15, -15, -1.5, 0, 1.5]); });
  it('what the eye sees gives the same spokes', () => { const set = (d: number) => Array.from({ length: 8 }, (_, k) => mod(d + 45 * k, 360).toFixed(4)).sort().join(); for (const v of s.SPEEDS) expect(set(s.turned(v))).toBe(set(s.looks(v))); });
  it('hours visited, counted by jumping', () => { for (const k of s.JUMPS) { const been = new Set<number>(); let n = 0; do been.add(s.hour(k, ++n)); while (s.hour(k, n) !== 12); expect(been.size).toBe(s.visits(k)); expect(n).toBe(s.visits(k)); } expect([s.visits(4), s.visits(5), s.visits(7), s.hour(5, 3), s.hour(5, 6)]).toEqual([3, 12, 12, 3, 6]); });
  it('six terms solve z^6 = 64 and a_100 = a_4 = -2', () => { for (let m = 1; m <= 6; m++) expect(abs(sub(pow(toP(s.term(m)), 6), p(64, 0)))).toBeLessThan(1e-9); expect(s.place(100)).toBe(4); expect(toP(s.term(100)).x).toBeCloseTo(-2, 12); expect(99).toBe(16 * 6 + 3); });
  it('self-check, with its likely mistakes', () => { const a = (m: number, d = 144) => geoTerm({ r: 2, deg: 0 }, { r: 1, deg: d }, m); expect(a(13).deg).toBe(288); expect(a(3).deg).toBe(288); expect(a(14).deg).toBe(72); expect(a(13, 72).deg).toBe(144); expect(new Set([1, 2, 3, 4, 5].map((m) => a(m).deg)).size).toBe(5); for (let m = 1; m <= 5; m++) expect(abs(sub(pow(toP(a(m)), 5), p(32, 0)))).toBeLessThan(1e-9); });
  it('replies', () => checkReplies({ wheel: s.wheelReply.all(), jump: s.jumpReply.all(), far: s.farReply.all() }));
});
