import { describe, expect, it } from 'vitest';
import { checkReplies } from './ideas-story';
import { quoted } from './ideas-sequences-tools';
import * as s from '../src/components/ideas/sequences/01-basics.story';

describe('the ear counts by multiplying', () => {
  it('numbers of the text', () => quoted('sequences/01-basics', [['622', 440 * Math.SQRT2], ['1.414', Math.SQRT2], ['386884', 622 ** 2], ['387200', 440 * 880], ['1.0595', s.Q], ['219', s.key(8) - s.key(1)], ['439', s.key(20) - s.key(13)], ['1.498', s.Q ** 7], ['129.7', 1.5 ** 12], ['128', 2 ** 7], ['192', 48 * 2 ** 2], ['76', 48 + 2 * 14], ['384', 48 * 2 ** 3], ['14', (48 - 6) / 3]]));
  it('only 622 is the middle, and it can be reached', () => { const ok = []; for (let f = 480; f <= 840; f++) if (s.isMiddle(f)) ok.push(f); expect(ok).toEqual([622]); expect(660 / 440).toBe(1.5); expect(880 / 660).toBeCloseTo(1.33, 2); });
  it('one setting of the slider doubles in twelve steps', () => { const ok = []; for (let i = 0; i <= 120; i++) { const q = 1.03 + i * 0.0005; if (s.isOctave(q)) ok.push(q.toFixed(4)); } expect(ok).toEqual(['1.0595']); expect(1.083 ** 12).toBeCloseTo(2.6, 1); });
  it('a pair seven steps apart has one ratio', () => { for (let k = 1; k <= 13; k++) expect(s.key(k + 7) / s.key(k)).toBeCloseTo(1.498, 3); });
  it('replies', () => checkReplies({ ear: s.earReply.all(), step: s.stepReply.all(), pair: s.pairReply.all() }));
});
