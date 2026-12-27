import { describe, expect, it } from 'vitest';
import { v3 } from '../src/lib/plot/math';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/space/topic.story';

describe('the opener of space', () => {
  it('two bodies, one first drawing: the same picture, opposite depths, both cubes', () => {
    const a = s.body(false, 0); const b = s.body(true, 0); a.forEach((v, i) => { expect(v[0]).toBeCloseTo(b[i]![0], 9); expect(v[2]).toBeCloseTo(b[i]![2], 9); expect(v[1]).toBeCloseTo(-b[i]![1], 9); });
    for (const q of [a, b, s.body(true, 30)]) for (const [i, j] of [[0, 1], [1, 2], [0, 4]] as const) expect(v3.len(v3.sub(q[i]!, q[j]!))).toBeCloseTo(2, 6);
    expect(Math.abs(s.body(false, 30)[0]![0] - s.body(true, 30)[0]![0])).toBeGreaterThan(0.3);
  });
  it('the nearer square is the lower one in the first body and the upper one in the second', () => {
    const mean = (q: ReturnType<typeof s.body>, f: number, k: number) => s.FACES[f]!.reduce((t, i) => t + q[i]![k]!, 0) / 4;
    for (const t of [0, 5, 20, 30]) { const a = s.body(false, t); const b = s.body(true, t); expect(mean(a, 2, 1)).toBeLessThan(mean(a, 4, 1)); expect(mean(a, 2, 2)).toBeLessThan(mean(a, 4, 2)); expect(mean(b, 4, 1)).toBeLessThan(mean(b, 2, 1)); }
  });
  it('the drawn angle changes, the real one is 90', () => { expect(s.inBox()).toBeCloseTo(90, 9); const all = Array.from({ length: 29 }, (_, i) => s.onPaper(-70 + 5 * i)); expect(Math.max(...all) - Math.min(...all)).toBeGreaterThan(50); expect(Math.max(...all.map((x) => Math.abs(x - s.onPaper(25))))).toBeGreaterThan(25); });
  it('diagonals', () => { expect(Math.hypot(4, 3)).toBe(5); expect(Math.hypot(4, 3, 4)).toBeCloseTo(Math.sqrt(41), 9); expect(Math.sqrt(41)).toBeCloseTo(6.4, 1); expect(Math.hypot(6, 8, 10)).toBeCloseTo(14.14, 2); expect(Math.hypot(10, 8)).toBeCloseTo(12.8, 1); });
  it('replies', () => checkReplies({
    face: (['', 'low', 'high', 'unknown'] as const).flatMap((g) => [s.faceReply(g, false), s.faceReply(g, true)]),
    right: (['', 'same', 'right', 'unknown'] as const).flatMap((g) => [s.rightReply(g, false), s.rightReply(g, true)]),
  }));
});
