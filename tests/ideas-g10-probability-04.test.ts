import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { allReplies } from '../src/components/ideas/answer';
import * as s from '../src/components/ideas/g10-probability/04-tree.story';

describe('doors and tickets', () => {
  it('the host never opens the chosen door or the car, and swapping wins exactly when the first choice was a goat', () => {
    let p = s.START, swap = 0;
    for (let i = 0; i < 3000; i++) { p = s.play(p, 1); const g = p.last!; expect(g.open === g.pick || g.open === g.car).toBe(false); if (3 - g.pick - g.open === g.car) swap++; expect(p.swap).toBe(swap); }
    expect(Math.abs(p.swap / p.n - 2 / 3)).toBeLessThan(0.03);
  });
  it('after 100, 200, ... games swapping is ahead', () => { let p = s.START; for (let i = 0; i < 20; i++) { p = s.play(p, 100); expect(p.swap / p.n).toBeGreaterThan(0.55); } });
  it('all four places have the same chance', () => { for (let k = 1; k <= 4; k++) expect(s.steps(k).reduce((m, [a, b]) => (m * a) / b, 1)).toBeCloseTo(0.25); expect(s.stepsTex(3)).toBe('\\frac34\\cdot \\frac23\\cdot \\frac12'); });
  it('the second ball is red in 3 of 5', () => { const b = 'RRRBB'.split(''), d = b.flatMap((_, i) => b.filter((_, j) => j !== i)); expect(d.filter((x) => x === 'R').length / d.length).toBe(0.6); });
  it('replies', () => {
    const few = s.play(s.START, 5), many = s.play(s.START, 100);
    checkReplies({ doors: (['', 'same', 'swap', 'stay'] as const).flatMap((g) => [s.doorReply(g, s.START), s.doorReply(g, few), s.doorReply(g, many)]), tickets: allReplies(['first', 'last', 'same'], s.ticketReply) });
  });
});
