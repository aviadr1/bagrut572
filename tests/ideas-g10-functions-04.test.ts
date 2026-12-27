import { describe, expect, it } from 'vitest';
import { allReplies } from '../src/components/ideas/answer';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-functions/04-transformations.story';

describe('echo and quiet', () => {
  it('the echo is there and back', () => { expect(s.D_ROWS.map(s.delay)).toEqual([0.1, 0.2, 0.5, 1]); expect(s.delay(51)).toBeCloseTo(0.3, 12); expect(s.clap(-0.01)).toBe(0); });
  it('silence only at -f(t)', () => {
    expect(s.left(-1, 0)).toBe(0); expect(s.left(-0.5, 0)).toBe(50); expect(s.left(-2, 0)).toBe(100); expect(s.left(0, 0)).toBe(100);
    for (let a = -2; a <= 1; a += 0.25) for (let l = 0; l <= 1.001; l += 0.1) if (a !== -1 || l) expect(s.left(a, l)).toBeGreaterThan(5);
    const late = (n: number) => Math.max(...Array.from({ length: 700 }, (_, i) => Math.abs(Math.sin((n * i) / 100) - Math.sin(n * (i / 100 - 0.2))))); expect(late(3)).toBeGreaterThan(late(1));
  });
  it('a reversed sound does not cancel', () => { expect(Math.max(...Array.from({ length: 100 }, (_, i) => Math.abs(s.noise(i / 10) + s.noise(-i / 10))))).toBeGreaterThan(1); });
  it('replies', () => checkReplies({ echo: allReplies(s.ECHO_GUESSES, s.echoReply), quiet: allReplies(s.QUIET_GUESSES, s.quietReply) }));
});
