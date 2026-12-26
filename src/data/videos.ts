import type { Video } from './types';
import data from './videos.json' with { type: 'json' };
import { checkVideos } from './validate.ts';
/**
 * The videos themselves are in videos.json, so the editor at /admin/ can change them.
 * Titles and channels are copied from YouTube oEmbed. Check with: node scripts/verify/videos.mjs. Best first inside each lesson.
 */
export const VIDEOS: Video[] = checkVideos(data);
