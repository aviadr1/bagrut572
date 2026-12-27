import { describe, expect, it } from 'vitest';
import PageZoom from '../src/components/ideas/g10-geometry/PageZoom';
import PaperFold from '../src/components/ideas/g10-geometry/PaperFold';
import { allReplies } from '../src/components/ideas/answer';
import { checkMarkup, checkReplies } from './ideas-story';
import * as s from '../src/components/ideas/g10-geometry/03-similarity.story';

describe('a sheet that keeps its shape', () => {
  it('only the root of 2 survives the fold', () => { expect(s.folded(Math.SQRT2)).toBeCloseTo(Math.SQRT2, 12); const ok = Array.from({ length: 91 }, (_, i) => s.stop((110 + i) / 100)).filter(s.keeps); expect(ok).toEqual([Math.SQRT2]); expect(s.folded(2)).toBe(1); });
  it('141 percent is the largest zoom that fits, and doubles the area', () => { for (let z = 100; z <= 200; z++) expect(s.fits(z)).toBe(z <= s.BEST); expect((s.BEST / 100) ** 2).toBeCloseTo(2, 1); expect(1.5 ** 2).toBe(2.25); expect((s.A3.w * s.A3.h) / (s.A4.w * s.A4.h)).toBeCloseTo(2, 1); });
  it('self-check: two pages on one', () => { expect(Math.round(100 / Math.SQRT2)).toBe(71); });
  it('replies', () => checkReplies({ fold: allReplies(s.FOLDS, s.foldReply), zoom: allReplies(s.ZOOMS, s.zoomReply) }));
  it('both drawings render', () => { checkMarkup(PaperFold as never); checkMarkup(PageZoom as never); });
});
