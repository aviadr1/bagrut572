import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-functions/03-powers-and-parity.story';

describe('giants and two folds', () => {
  it('the load grows like the length', () => { for (const k of [0.1, ...s.K_ROWS]) expect(s.load(k)).toBeCloseTo(k, 12); expect([s.bone(10), s.weight(10)]).toEqual([100, 1000]); expect([2 * s.bone(3), 5 * s.weight(3)]).toEqual([18, 135]); });
  it('two folds are half a turn and nothing else', () => {
    const far = (deg: number) => Math.max(...s.FLAG.map((q) => { const a = s.foldX(s.foldY(q)), b = s.turn(q, deg); return Math.hypot(a.x - b.x, a.y - b.y); }));
    expect(far(180)).toBeLessThan(1e-9); for (let d = 0; d < 180; d += 15) expect(far(d)).toBeGreaterThan(0.5);
  });
  it('replies', () => checkReplies({ load: allReplies(s.LOAD_GUESSES, s.loadReply), turn: allReplies(s.TURN_GUESSES, s.turnReply) }));
});
