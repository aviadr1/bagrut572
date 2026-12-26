import type { Video } from './types';
import data from './videos.json' with { type: 'json' };
import extra from './videos-extra.json' with { type: 'json' };
import { checkVideos } from './validate.ts';

const union = (a: string[] = [], b: string[] = []) => [...new Set([...a, ...b])];

/**
 * One list out of two files, by youtubeId. `first` gives the order; for an id in both files `lessons` and `units` are united
 * and the other fields come from `base`.
 */
export function mergeVideos(first: Video[], base: Video[]): Video[] {
  const baseById = new Map(base.map((v) => [v.youtubeId, v]));
  const ids = new Set(first.map((v) => v.youtubeId));
  const merged = first.map((v) => {
    const b = baseById.get(v.youtubeId);
    return b ? { ...v, ...b, lessons: union(b.lessons, v.lessons), units: union(b.units, v.units) } : v;
  });
  return [...merged, ...base.filter((v) => !ids.has(v.youtubeId))];
}

/**
 * The videos are in videos.json, which the editor at /admin/ can change, and in videos-extra.json (matches for single units).
 * Titles and channels are copied from YouTube oEmbed. Check with: node scripts/verify/videos.mjs.
 * Best first inside each lesson and unit; videos-extra.json comes first, so its order decides for the units it covers.
 */
export const VIDEOS: Video[] = mergeVideos(checkVideos(extra, 'videos-extra.json'), checkVideos(data));
