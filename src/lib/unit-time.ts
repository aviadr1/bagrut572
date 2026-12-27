/**
 * How long a whole unit takes, not only its reading. The single place for this estimate.
 *
 * Assumptions. They are rough on purpose, and were not measured on students:
 * - Explanation: the `minutes` of the unit file.
 * - Video: only the first one on the page (order: video-order.ts), from the second it starts at. The others are a choice. No video, no time.
 * - Guided lesson: the `minutes` written in it.
 * - Practice: minutes for each part by level, solving and checking together. Level 4 is an exam question:
 *   50 minutes in the exam for about 5 parts, so 10 for a part.
 * - Short test: 2 minutes a question. The questions are short and checked by the page.
 *
 * Core is the least that finishes a unit: the explanation, the first exercises on the page up to about 15 minutes
 * (at least one, however long it is), and the short test. In a closing unit (level 4) the practice is the first exercise at
 * exam level instead: the unit is there for the combined question, and the easy ones would tick it without meeting it.
 * The video, the guided lesson and the other exercises are extra.
 * It runs while building, so the page gets numbers and not all the exercises.
 */
import { EXERCISES } from '../data/exercises';
import { VIDEOS } from '../data/videos';
import type { Exercise, Video } from '../data/types';
import { loadGuided } from './interactive';
import { inUnitOrder } from './video-order';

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
  /** The one exercise of the core is the first at exam level, not the first on the page. */
  coreExam: boolean;
}

export function estimateUnitTime(unit: {
  read: number;
  video?: Pick<Video, 'minutes' | 'start'>;
  guided?: number;
  /** In the order of the page. */
  practice: { level: Exercise['level']; parts: number }[];
  quiz: number;
  /** A closing unit, that puts the whole lesson together. */
  closing?: boolean;
}): UnitTime {
  const watch = Math.max(0, (unit.video?.minutes ?? 0) - (unit.video?.start ?? 0) / 60);
  const each = unit.practice.map((e) => PART_MINUTES[e.level] * e.parts);
  const exam = unit.closing ? unit.practice.findIndex((e) => e.level === 4) : -1;
  let coreExercises = 0, corePractice = 0;
  if (exam >= 0) [coreExercises, corePractice] = [1, each[exam]];
  else while (coreExercises < each.length && (coreExercises === 0 || corePractice + each[coreExercises] <= CORE_PRACTICE_MINUTES)) corePractice += each[coreExercises++];
  const always = unit.read + unit.quiz * QUIZ_QUESTION_MINUTES;
  return {
    full: Math.round(always + watch + (unit.guided ?? 0) + each.reduce((s, m) => s + m, 0)),
    core: Math.round(always + corePractice),
    coreExercises,
    exercises: each.length,
    coreExam: exam >= 0,
  };
}

/** The estimate for a unit of the site. The order of videos and exercises is the one of the unit page. */
export async function unitTime(unitId: string, read: number, level?: number): Promise<UnitTime> {
  const own = EXERCISES.filter((e) => e.unit === unitId);
  return estimateUnitTime({
    read,
    video: inUnitOrder(VIDEOS.filter((v) => v.units?.includes(unitId)))[0],
    guided: (await loadGuided(unitId))?.minutes,
    practice: own.filter((e) => e.use !== 'quiz').sort((a, b) => a.level - b.level).map((e) => ({ level: e.level, parts: e.parts.length })),
    quiz: own.filter((e) => e.use === 'quiz').length,
    closing: level === 4,
  });
}
