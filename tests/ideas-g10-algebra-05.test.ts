import { expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-algebra/05-inequalities.story';

it('stopping distances', () => { expect([s.react(50), s.brake(50), s.stop(50)]).toEqual([15, 25, 40]); expect([s.react(100), s.brake(100), s.stop(100)]).toEqual([30, 100, 130]); });
it('which speeds stop in time', () => { for (let v = 0; v <= 100; v++) { expect(s.stop(v) <= 40 + 1e-9).toBe(v <= 50); expect(s.stop(v) <= 28 + 1e-9).toBe(v <= 40); } for (const t of [-8, 5]) expect(t * t + 3 * t).toBe(40); for (const t of [-7, 4]) expect(t * t + 3 * t).toBe(28); });
it('the order after multiplying', () => { for (const k of [-2, -1, -0.5, 0, 0.5, 2]) expect(s.sign(k)).toBe(s.LOW * k < s.HIGH * k ? '\\lt' : s.LOW * k > s.HIGH * k ? '\\gt' : '='); });
it('replies', () => checkReplies({ stop: s.stopReply.all(), flip: s.flipReply.all() }));
