import { describe, expect, it } from 'vitest';
import { VIDEOS } from '../src/data/videos';
import { inUnitOrder, madeWithAi } from '../src/lib/video-order';

const v = (id: string, channel: string, lang: 'he' | 'en') => ({ id, channel, lang });
const ids = (list: { id: string }[]) => list.map((x) => x.id).join(' ');

describe('order of videos in a unit', () => {
  it('puts people first, Hebrew before English, and AI videos last', () => {
    const list = [v('ai', 'קליק של ידע', 'he'), v('en', '3Blue1Brown', 'en'), v('he1', 'עובד לב ארי', 'he'), v('he2', 'KhanAcademyHebrew', 'he')];
    expect(ids(inUnitOrder(list))).toBe('he1 he2 en ai');
    expect(ids(list)).toBe('ai en he1 he2');
  });
  it('recognises the AI channel as it is written in the data, and no other', () => {
    expect(VIDEOS.some(madeWithAi)).toBe(true);
    expect(madeWithAi({ channel: 'Khan Academy' })).toBe(false);
  });
});
