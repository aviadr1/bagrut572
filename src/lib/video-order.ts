/** The order of videos inside a unit, and which videos are made with AI. Works on plain data, so tests can use it. */
import type { Video } from '../data/types';

/** Channels that say on their own page that their videos are made with AI (checked December 2026). */
const AI_CHANNELS = ['קליק של ידע'];
export const madeWithAi = (v: Pick<Video, 'channel'>) => AI_CHANNELS.includes(v.channel.trim());

const rank = (v: Pick<Video, 'channel' | 'lang'>) => (madeWithAi(v) ? 2 : v.lang === 'he' ? 0 : 1);
/** People first, Hebrew before English, and videos made with AI last. Equal videos keep the order of the JSON files. */
export const inUnitOrder = <V extends Pick<Video, 'channel' | 'lang'>>(videos: V[]): V[] => [...videos].sort((a, b) => rank(a) - rank(b));

/** An explicit overview link still belongs here when a different lesson uses the same video. */
export const videosForPage = (videos: Video[], id: string, isUnit: boolean) =>
  videos.filter(v => isUnit ? v.units?.includes(id)
    : v.lessons?.includes(id) && !v.units?.some(u => u.startsWith(id + '/')));

export function videoUrl(v: Pick<Video, 'url' | 'youtubeId' | 'start'>) {
  const url = v.url ?? 'https://www.youtube.com/watch?v=' + v.youtubeId;
  if (!v.start) return url;
  const target = new URL(url);
  if (target.searchParams.has('t') || target.searchParams.has('start') || target.hash.startsWith('#t=')) return url;
  target.searchParams.set('t', v.start + 's');
  return target.href;
}
