import { SITTINGS, OTHER_PAPERS } from './exam-catalog/papers.ts';

/** Original URLs retain video, playlist and any timing parameters. */
const papers = [...SITTINGS, ...OTHER_PAPERS];
export const OVAD_SITTING_PLAYLISTS: Record<string, string> = Object.fromEntries(
  papers.flatMap(s => s.playlist ? [[s.id, s.playlist]] : []));
export const OVAD_QUESTION_VIDEOS: Record<string, string> = Object.fromEntries(
  papers.flatMap(s => s.questions.flatMap(q => q.video ? [[s.id + '-q' + q.n, q.video]] : [])));

/** Direct YouTube URL for a single question, falling back to the sitting playlist if available. */
export function ovadSolutionFor(questionId: string): { url: string; label: string; isPlaylist: boolean } | undefined {
  const direct = OVAD_QUESTION_VIDEOS[questionId];
  if (direct) return { url: direct, label: 'פתרון בווידאו (עובד לב ארי, YouTube)', isPlaylist: false };
  const sitting = questionId.replace(/-q\d+$/, '');
  const playlist = OVAD_SITTING_PLAYLISTS[sitting];
  if (playlist) return { url: playlist, label: 'פלייליסט פתרונות (עובד לב ארי, YouTube)', isPlaylist: true };
  return undefined;
}
