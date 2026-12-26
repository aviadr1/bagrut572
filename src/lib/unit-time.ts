/**
 * How long a whole unit takes, not only its reading. The single place for this estimate.
 *
 * Assumptions. They are rough on purpose, and were not measured on students:
 * - Explanation: the `minutes` of the unit file.
 * - Video: only the first one on the page (Hebrew first), from the second it starts at. The others are a choice. No video, no time.
 * - Guided lesson: the `minutes` written in it.
 * - Practice: minutes for each part by level, solving and checking together. Level 4 is an exam question:
 *   50 minutes in the exam for about 5 parts, so 10 for a part.
 * - Short test: 2 minutes a question. The questions are short and checked by the page.
 *
 * Core is the least that finishes a unit: the explanation, the first exercises on the page up to about 15 minutes
 * (at least one, however long it is), and the short test. The video, the guided lesson and the other exercises are extra.
 * It runs while building, so the page gets numbers and not all the exercises.
 */
import { EXERCISES } from '../data/exercises';
import { VIDEOS } from '../data/videos';
import type { Exercise, Video } from '../data/types';
import { loadGuided } from './interactive';

export const PART_MINUTES: Record<Exercise['level'], number> = { 1: 2, 2: 4, 3: 6, 4: 10 };
export const QUIZ_QUESTION_MINUTES = 2;
export const CORE_PRACTICE_MINUTES = 15;

export interface UnitTime {
  /** Everything in the unit. */
  full: number;
  /** Only the core, see above. */
  core: number;
  /** How many exercises are in the core, counted from the first on the page, and how many there are. */
  coreExercises: number;
  exercises: number;
}

export function estimateUnitTime(unit: {
  read: number;
  video?: Pick<Video, 'minutes' | 'start'>;
  guided?: number;
  /** In the order of the page. */
  practice: { level: Exercise['level']; parts: number }[];
  quiz: number;
}): UnitTime {
  const watch = Math.max(0, (unit.video?.minutes ?? 0) - (unit.video?.start ?? 0) / 60);
  const each = unit.practice.map((e) => PART_MINUTES[e.level] * e.parts);
  let coreExercises = 0, corePractice = 0;
  while (coreExercises < each.length && (coreExercises === 0 || corePractice + each[coreExercises] <= CORE_PRACTICE_MINUTES)) corePractice += each[coreExercises++];
  const always = unit.read + unit.quiz * QUIZ_QUESTION_MINUTES;
  return {
    full: Math.round(always + watch + (unit.guided ?? 0) + each.reduce((s, m) => s + m, 0)),
    core: Math.round(always + corePractice),
    coreExercises,
    exercises: each.length,
  };
}

/** The estimate for a unit of the site. The order of videos and exercises is the one of the unit page. */
export async function unitTime(unitId: string, read: number): Promise<UnitTime> {
  const own = EXERCISES.filter((e) => e.unit === unitId);
  const videos = VIDEOS.filter((v) => v.units?.includes(unitId));
  return estimateUnitTime({
    read,
    video: videos.find((v) => v.lang === 'he') ?? videos[0],
    guided: (await loadGuided(unitId))?.minutes,
    practice: own.filter((e) => e.use !== 'quiz').sort((a, b) => a.level - b.level).map((e) => ({ level: e.level, parts: e.parts.length })),
    quiz: own.filter((e) => e.use === 'quiz').length,
  });
}
