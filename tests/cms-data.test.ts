import { describe, expect, it } from 'vitest';
import { RESOURCES } from '../src/data/resources';
import { checkResources, checkVideos } from '../src/data/validate';
import { VIDEOS } from '../src/data/videos';

describe('JSON data edited in /admin/', () => {
  const video = VIDEOS[0], resource = RESOURCES[0];
  it('loads real Hebrew text', () => {
    expect(VIDEOS.length).toBeGreaterThan(50);
    expect(RESOURCES.length).toBeGreaterThan(50);
    expect(video.why).toMatch(/[א-ת]/);
    expect(JSON.stringify([VIDEOS, RESOURCES])).not.toMatch(/\\\\u05/);
  });
  it.each([
    ['unknown lesson', { ...video, lessons: ['complex/99-nope'] }, /lessons/],
    ['unit of an unknown lesson', { ...video, units: ['complex/99-nope/01-x'] }, /units/],
    ['unknown topic', { ...video, topic: 'biology' }, /topic/],
    ['whole address instead of an id', { ...video, youtubeId: 'https://youtu.be/abc' }, /youtubeId/],
    ['missing reason', { ...video, why: '' }, /why/],
    ['misspelled field', { ...video, minuts: 3 }, /unknown field minuts/],
  ])('rejects a video with %s', (_, bad, message) => expect(() => checkVideos([bad])).toThrow(message));
  it.each([
    ['a script address', { ...resource, url: 'javascript:alert(1)' }, /url/],
    ['a numeric year', { ...resource, year: 2026 }, /year/],
    ['an unknown kind', { ...resource, kind: 'book' }, /kind/],
  ])('rejects a resource with %s', (_, bad, message) => expect(() => checkResources([bad])).toThrow(message));
  it('rejects duplicates and accepts a valid unit', () => {
    expect(() => checkVideos([video, video])).toThrow(/appears twice/);
    expect(checkVideos([{ ...video, units: ['complex/04-de-moivre/01-powers'] }])).toHaveLength(1);
  });
});
