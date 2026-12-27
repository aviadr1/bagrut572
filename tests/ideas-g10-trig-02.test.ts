import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-trig/02-values.story';
import { checkReplies } from './ideas-story';

describe('g10-trig/02-values', () => {
  it('numbers in the text and in the replies', () => {
    expect([30, 45, 60, 90].map((t) => Math.round(100 * s.sinDeg(t)))).toEqual([50, 71, 87, 100]);
    expect(Math.round(100 * (s.sinDeg(90) - s.sinDeg(60)))).toBe(13);
    expect([30, 45].map((t) => (s.sinDeg(t) + s.cosDeg(t)).toFixed(2))).toEqual(['1.37', '1.41']);
    expect([30, 60].map((t) => (s.sinDeg(t) ** 2).toFixed(2))).toEqual(['0.25', '0.75']);
    for (let t = 0; t <= 90; t++) { expect(s.sinDeg(t) ** 2 + s.cosDeg(t) ** 2).toBeCloseTo(1, 12); expect(s.sinDeg(t) + s.cosDeg(t)).toBeLessThan(1.5); }
    expect(Math.hypot(30, 40)).toBe(50); expect(((Math.asin(0.6) * 180) / Math.PI).toFixed(2)).toBe('36.87');
  });
  it('replies', () => checkReplies({ wheel: allReplies(['third', 'half', 'most'], s.wheelReply), squares: allReplies(['up', 'same', 'down'], s.squareReply) }));
});
