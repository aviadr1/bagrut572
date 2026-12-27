import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { quoted } from './ideas-sequences-tools';
import { geoTerm, toP } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex-sequences/01-spirals.story';

describe('the shadow of a spiral', () => {
  it('numbers of the text', () => quoted('complex-sequences/01-spirals', [['1.3', s.shadow(0) - s.shadow(1)], ['3.7', s.shadow(1) - s.shadow(2)], ['5', s.shadow(2) - s.shadow(3)], ['0.54', s.SHRINK ** 12], ['5.4', s.fade(12)], ['2.9', s.fade(24)], ['25.71', s.area(1)], ['16.46', s.area(2)], ['10.53', s.area(3)], ['6.85', ((1 + Math.sqrt(5)) / 2) ** 4]]));
  it('wrong guess: subtracting again', () => expect(2 * s.fade(12) - 10).toBeCloseTo(0.8, 1));
  it('areas from the coordinates of the terms', () => { const z = [1, 2, 3, 4].map((n) => toP(geoTerm({ r: 10, deg: 0 }, s.Q, n))); for (const n of [1, 2, 3]) expect(Math.abs(z[n - 1]!.x * z[n]!.y - z[n - 1]!.y * z[n]!.x) / 2).toBeCloseTo(s.area(n), 9); });
  it('self-check: the first real term', () => { const t = [2, 3, 4].map((n) => geoTerm({ r: 16, deg: 0 }, { r: 0.5, deg: 60 }, n)); expect(t.map((z) => z.deg)).toEqual([60, 120, 180]); expect(toP(t[2]!).x).toBeCloseTo(-2, 12); });
  it('replies', () => checkReplies({ move: s.moveReply.all(), lap: s.lapReply.all(), area: s.areaReply.all() }));
});
