import { expect, it } from 'vitest';
import { VIDEOS, mergeVideos } from '../src/data/videos';

const v = { youtubeId: 'aaaaaaaaaaa', title: 't', channel: 'c', lang: 'he', topic: 'vectors', why: 'base' } as const;
const w = { ...v, youtubeId: 'bbbbbbbbbbb' };

it('merges by youtubeId: extra order first, lessons and units united, base text kept', () => {
  const out = mergeVideos([w, { ...v, why: 'extra', units: ['x/1', 'x/2'], lessons: ['x'], start: 30 }], [{ ...v, units: ['x/1', 'x/3'] }]);
  expect(out.map((x) => x.youtubeId)).toEqual([w.youtubeId, v.youtubeId]);
  expect(out[1]).toMatchObject({ why: 'base', start: 30, lessons: ['x'], units: ['x/1', 'x/3', 'x/2'] });
});
it('no video appears twice on the site', () => expect(new Set(VIDEOS.map((x) => x.youtubeId)).size).toBe(VIDEOS.length));
