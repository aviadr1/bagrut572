import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { quoted } from './ideas-sequences-tools';
import { geoTerm, toP } from '../src/lib/plot/math';
import * as s from '../src/components/ideas/complex-sequences/topic.story';

describe('opener of complex sequences', () => {
  it('the swing is the real part of a geometric sequence', () => { for (const d of s.ANGLES) for (const n of [0, 1, 5, 12]) expect(s.swing(d, n)).toBeCloseTo(toP(geoTerm({ r: 10, deg: 0 }, { r: s.SHRINK, deg: d }, n + 1)).x, 9); });
  it('sides: one real ratio never changes side, the other always does, 30 degrees passes in six steps', () => {
    for (let n = 0; n < 24; n++) { expect(s.swing(0, n)).toBeGreaterThan(0); expect(s.swing(180, n) * s.swing(180, n + 1)).toBeLessThan(0); } expect(s.swing(30, 6)).toBeLessThan(0); expect(s.ANGLES.map(s.back)).toEqual([null, 12, 4, 2]);
  });
  it('distances of the text', () => quoted('complex-sequences', [['1.13', 4 * 0.9 ** 12], ['7.18', 4 * 1.05 ** 12]]));
  it('replies', () => checkReplies({ swing: s.swingReply.all(), knob: s.knobReply.all() }));
});
