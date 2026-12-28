import type { Video } from './types';
import data from './videos.json' with { type: 'json' };
import g10Algebra from './topics/g10-algebra/videos.json' with { type: 'json' };
import g10Functions from './topics/g10-functions/videos.json' with { type: 'json' };
import g10Derivative from './topics/g10-derivative/videos.json' with { type: 'json' };
import g10Roots from './topics/g10-roots/videos.json' with { type: 'json' };
import g10Extremum from './topics/g10-extremum/videos.json' with { type: 'json' };
import g10Geometry from './topics/g10-geometry/videos.json' with { type: 'json' };
import g10Trig from './topics/g10-trig/videos.json' with { type: 'json' };
import g10Lines from './topics/g10-lines/videos.json' with { type: 'json' };
import g10Statistics from './topics/g10-statistics/videos.json' with { type: 'json' };
import g10Probability from './topics/g10-probability/videos.json' with { type: 'json' };
import g9Algebra from './topics/g9-algebra/videos.json' with { type: 'json' };
import g9Graphs from './topics/g9-graphs/videos.json' with { type: 'json' };
import g9Geometry from './topics/g9-geometry/videos.json' with { type: 'json' };
import g9Similarity from './topics/g9-similarity/videos.json' with { type: 'json' };
import g9Probability from './topics/g9-probability/videos.json' with { type: 'json' };
import { checkVideos, readVideos } from './validate.ts';
/**
 * The videos themselves are in JSON files, so the editor at /admin/ can change them: videos.json for the topics of 572,
 * and topics/<id>/videos.json for each later topic (listed here because scripts load this file with plain node).
 * Titles and channels are copied from YouTube oEmbed. Check with: node scripts/verify/videos.mjs. Best first inside each lesson.
 */
const OF_TOPIC: Record<string, unknown> = {
  'g10-algebra': g10Algebra, 'g10-functions': g10Functions, 'g10-derivative': g10Derivative, 'g10-roots': g10Roots, 'g10-extremum': g10Extremum, 'g10-geometry': g10Geometry, 'g10-trig': g10Trig, 'g10-lines': g10Lines, 'g10-statistics': g10Statistics, 'g10-probability': g10Probability,
  'g9-algebra': g9Algebra, 'g9-graphs': g9Graphs, 'g9-geometry': g9Geometry, 'g9-similarity': g9Similarity, 'g9-probability': g9Probability,
};
export const VIDEOS: Video[] = checkVideos([
  ...readVideos(data),
  ...Object.entries(OF_TOPIC).flatMap(([id, list]) => readVideos(list, `topics/${id}/videos.json`)),
], 'all video collections');
