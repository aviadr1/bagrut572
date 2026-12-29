import { policy } from '../../data/exam-catalog/facts.json';
import { shareUrl as shareMessage } from '../../lib/site-links';
import { useEffect, useMemo, useState } from 'react';
import type { TopicId } from '../../data/curriculum';
import { courseById, topicsOf } from '../../data/courses';
import { LESSON_NEEDS } from '../../data/lesson-needs';
import { onProgressChange } from '../../lib/progress';
import { stateOf } from '../../lib/unit-state';
import type { UnitTime } from '../../lib/unit-time';
import './StudyPlan.css';

/** The times are the estimate of src/lib/unit-time.ts. */
export interface CatalogUnit extends UnitTime {
  id: string;
  title: string;
  lessonId: string;
  lessonTitle: string;
  topicId: TopicId;
  /** How many of the mapped exam questions use this lesson. */
  asked: number;
  /** How much they use this unit, recent ones more. */
  weight: number;
  /** Number of questions in the short test, 0 if there is none. */
  quiz: number;
}

/** A unit with the minutes the plan gives it: the core or everything. */
export type PlanUnit = CatalogUnit & { minutes: number };

export interface BagrutItem {
  id: string;
  sittingLabel: string;
  exam: string;
  n: number;
  examUrl: string;
  solutionUrl: string;
  /** For each part, the units that teach it. */
  parts?: string[][];
  /** Recent questions count more. */
  weight?: number;
}

interface Props {
  catalog: CatalogUnit[];
  bagrutByTopic: Record<TopicId, BagrutItem[]>;
}

export interface SavedPlan {
  /** Length of the whole plan, counted from startDate. */
  days: number;
  examDate: string;
  /** The date of day 1. Empty only until the page has loaded in the browser. */
  startDate: string;
  /** Units and "bagrut:" questions finished before the plan was last divided again. They are not scheduled again. */
  settled: string[];
  topics: TopicId[];
  includeSequencesBg: boolean;
  showAllUnits: boolean;
  /** How long the student can work in a day. */
  minutesPerDay: number;
  /** Lessons the student knows already. They take no time, and exam questions may use them. */
  known: string[];
  checked: Record<string, true>;
}

interface AssignmentPayload {
  title: string;
  units: string[];
  triage: boolean;
}

interface PlanDay {
  dayNumber: number;
  dateLabel: string;
  units: PlanUnit[];
  bagrut: BagrutItem | null;
  /** The question has parts on units that are not in the plan. */
  beyond: boolean;
  totalMinutes: number;
}

const PLAN_STORAGE_KEY = 'bagrut572:plan:v1';
const DAY_PRESETS = [3, 7, 14, 30] as const;
const MINUTES_PRESETS = [30, 60, 90, 120, 180, 240] as const;
/** Nobody is told to study more than this in a day. */
const MAX_MINUTES_PER_DAY = 480;
const [CHAPTER_A_TOPICS, CHAPTER_B_TOPICS] = courseById('572')!.groups.map(g => g.topics);
const picks = policy.picks;
const EXAM_TOPIC_SET = new Set<TopicId>([...CHAPTER_A_TOPICS, ...CHAPTER_B_TOPICS]);

/** The order of the steps on a unit page (UnitView.astro). */
const UNIT_PATH = 'כל יחידה נפתחת בהסבר. אחריו סרטון, פתרון משותף, תרגול ומבחן קצר, לפי מה שיש ביחידה. יחידה מסומנת כאן לבד אחרי שעוברים את המבחן הקצר.';

const TIME_NOTE = 'הזמן הוא הערכה. המספר הנמוך הוא להסבר, לחלק מהתרגול ולמבחן הקצר, והגבוה כולל גם את הסרטון, הפתרון המשותף וכל התרגול.';

const countUnits = (n: number) => (n === 1 ? 'יחידה אחת' : `${n} יחידות`);

/** The time of whole units, from the core to everything. */
function timeOf(units: CatalogUnit[], triage = false): string {
  const extra = triage ? 1 : 0;
  const core = units.reduce((s, u) => s + u.core, extra), full = units.reduce((s, u) => s + u.full, extra);
  return core === full ? `כ ${core} דקות` : `${core} עד ${full} דקות`;
}

/** What the core of a unit is, in the words of the unit page. */
function coreOf(u: CatalogUnit): string {
  const practice = u.coreExam ? 'השאלה הראשונה ברמת בגרות' : u.coreExercises === 0 ? '' : u.coreExercises === u.exercises ? 'כל התרגול' : u.coreExercises === 1 ? 'התרגיל הראשון' : `${u.coreExercises} התרגילים הראשונים`;
  return ['ההסבר', practice, u.quiz > 0 ? 'המבחן הקצר' : ''].filter(Boolean).join(', ');
}

/** A full question gets a third of the 2.5 hours of the exam. */
const EXAM_QUESTION_MINUTES = Math.round(policy.durationMinutes / picks);

/** The question numbers whose main topic this was in the mapped exams. tests/study-plan.test.ts compares it with EXAM_MAP. */
export const TOPIC_QUESTIONS: Partial<Record<TopicId, number[]>> = {
  analytic: [1],
  vectors: [2],
  space: [2],
  complex: [3],
  'complex-sequences': [3],
  'exp-log': [4, 5],
  growth: [],
};

/** How many of the 3 questions of the exam the chosen topics really prepare for. */
export function describeCoverage(topics: TopicId[]): { questions: number[]; enough: boolean; text: string; notes: string[] } {
  const questions = [...new Set(topics.flatMap((t) => TOPIC_QUESTIONS[t] ?? []))].sort();
  const enough = questions.length >= picks && questions.some((n) => n <= 3) && questions.some((n) => n >= 4);
  const list = questions.length === 1 ? `שאלה ${questions[0]}` : `שאלות ${questions.slice(0, -1).join(', ')} ו ${questions.at(-1)}`;
  const text = enough
    ? `לפי מבנה הבחינות שמיפינו, הבחירה מכסה את ${list}. זה מספיק ל ${picks} שאלות משני הפרקים.`
    : questions.length === 0
      ? `לפי מבנה הבחינות שמיפינו, הבחירה עוד לא מכסה אף שאלה שלמה, וצריך ${picks}.`
      : questions.length < picks
        ? `לפי מבנה הבחינות שמיפינו, הבחירה מכסה רק את ${list}, וצריך ${picks} שאלות.`
        : `לפי מבנה הבחינות שמיפינו, הבחירה מכסה את ${list}, אבל אין בה שאלה מפרק ב.`;
  const notes: string[] = [];
  if (topics.includes('complex') && topics.includes('complex-sequences')) notes.push('מספרים מרוכבים ומרוכבים בסדרה הנדסית הם אותה שאלה בבחינה, שאלה 3. כדאי ללמוד את שניהם, אבל הם נספרים פעם אחת.');
  if (topics.includes('vectors') && topics.includes('space')) notes.push('וקטורים והנדסת המרחב הם אותה שאלה בבחינה, שאלה 2. כדאי ללמוד את שניהם, אבל הם נספרים פעם אחת.');
  if (topics.includes('growth')) notes.push('גדילה ודעיכה נמצאת בתוכנית הלימודים ויכולה להופיע, אבל היא לא הייתה הנושא המרכזי של אף שאלה בבחינות 572 ו 582 שמיפינו. לכן היא לא נספרת כאן כשאלה.');
  if (!enough && topics.length > 0 && !topics.includes('exp-log')) notes.push('פונקציות מעריכיות ולוגריתמיות מכסות את שתי השאלות של פרק ב, 4 ו 5.');
  return { questions, enough, text, notes };
}

const DEFAULT_PLAN: SavedPlan = {
  days: 14,
  examDate: '',
  startDate: '',
  settled: [],
  // No topic is preferred: the student chooses.
  topics: [],
  includeSequencesBg: true,
  showAllUnits: false,
  minutesPerDay: 60,
  known: [],
  checked: {},
};

const TOPICS = topicsOf(courseById('572')!);
const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t])) as Record<TopicId, (typeof TOPICS)[number]>;

function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const toUTC = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};
const fromUTC = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const isDate = (x: unknown): x is string => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) && Number.isFinite(toUTC(x)) && fromUTC(toUTC(x)) === x;
/** Whole days from one date to another. In UTC, so that a change of the clock never costs a day. */
const daysBetween = (from: string, to: string) => Math.round((toUTC(to) - toUTC(from)) / 86_400_000);
const addDays = (iso: string, n: number) => fromUTC(toUTC(iso) + n * 86_400_000);
const clampDays = (n: number) => Math.max(1, Math.min(90, n));

function formatDayOffset(startDate: string, offset: number): string {
  if (!startDate) return '';
  const [, m, d] = addDays(startDate, offset).split('-').map(Number);
  return `${d}.${m}`;
}

export interface PlanStatus {
  /** Days that have passed since day 1, so also the index of today's block. */
  dayIndex: number;
  /** Until the exam if there is a date, otherwise until the plan ends. */
  daysLeft: number;
  phase: 'active' | 'ended' | 'exam-today' | 'exam-passed';
}

export function planStatus(plan: Pick<SavedPlan, 'days' | 'examDate' | 'startDate'>, today: string): PlanStatus {
  if (!today || !plan.startDate) return { dayIndex: 0, daysLeft: plan.days, phase: 'active' };
  const dayIndex = Math.max(0, daysBetween(plan.startDate, today));
  if (plan.examDate) {
    const daysLeft = daysBetween(today, plan.examDate);
    return { dayIndex, daysLeft, phase: daysLeft < 0 ? 'exam-passed' : daysLeft === 0 ? 'exam-today' : dayIndex >= plan.days ? 'ended' : 'active' };
  }
  const daysLeft = plan.days - dayIndex;
  return { dayIndex, daysLeft, phase: daysLeft > 0 ? 'active' : 'ended' };
}

/** Divides what is not done yet over the days that are left, from today. */
export function replan(plan: SavedPlan, today: string, done: string[]): SavedPlan {
  const { daysLeft } = planStatus(plan, today);
  if (daysLeft < 1) return plan;
  return { ...plan, startDate: today, days: clampDays(daysLeft), settled: [...new Set([...plan.settled, ...done])] };
}

export function parseSavedPlan(raw: string | null, today: string): SavedPlan {
  const fresh = { ...DEFAULT_PLAN, startDate: today };
  try {
    if (!raw) return fresh;
    const parsed = JSON.parse(raw) as Partial<SavedPlan>;
    const days = typeof parsed.days === 'number' && parsed.days >= 1 && parsed.days <= 90 ? Math.round(parsed.days) : DEFAULT_PLAN.days;
    const examDate = isDate(parsed.examDate) ? parsed.examDate : '';
    // Plans saved before there was a start date: "days" was counted on the day the exam date was chosen, so that day can be recovered.
    const start = isDate(parsed.startDate) ? parsed.startDate : examDate ? addDays(examDate, -days) : today;
    const startDate = start > today ? today : start;
    const settled = Array.isArray(parsed.settled) ? parsed.settled.filter((x): x is string => typeof x === 'string') : [];
    const known = Array.isArray(parsed.known) ? parsed.known.filter((x): x is string => typeof x === 'string') : [];
    const topics = Array.isArray(parsed.topics)
      ? parsed.topics.filter((t): t is TopicId => typeof t === 'string' && EXAM_TOPIC_SET.has(t as TopicId)).slice(0, picks)
      : DEFAULT_PLAN.topics;
    const includeSequencesBg = typeof parsed.includeSequencesBg === 'boolean' ? parsed.includeSequencesBg : true;
    const showAllUnits = typeof parsed.showAllUnits === 'boolean' ? parsed.showAllUnits : false;
    const minutesPerDay = MINUTES_PRESETS.find((m) => m === parsed.minutesPerDay) ?? DEFAULT_PLAN.minutesPerDay;
    const checked: Record<string, true> = {};
    if (parsed.checked && typeof parsed.checked === 'object') {
      for (const [k, v] of Object.entries(parsed.checked)) {
        if (v === true) checked[k] = true;
      }
    }
    return { days, examDate, startDate, settled, topics, includeSequencesBg, showAllUnits, minutesPerDay, known, checked };
  } catch {
    return fresh;
  }
}

function loadSavedPlan(today: string): SavedPlan {
  try {
    return parseSavedPlan(window.localStorage.getItem(PLAN_STORAGE_KEY), today);
  } catch {
    return parseSavedPlan(null, today);
  }
}

function decodeBase64Url(input: string): string | null {
  try {
    const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
    const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
    const bin = atob(normalized + pad);
    const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

function parseAssignmentFromUrl(validIds: Set<string>): AssignmentPayload | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);

  const assignParam = params.get('assign');
  if (assignParam) {
    const decoded = decodeBase64Url(assignParam);
    if (decoded) {
      try {
        const obj = JSON.parse(decoded) as { t?: unknown; title?: unknown; u?: unknown; units?: unknown; tr?: unknown; triage?: unknown };
        const rawUnits = Array.isArray(obj.u) ? obj.u : Array.isArray(obj.units) ? obj.units : [];
        const units = [...new Set(rawUnits.filter((x): x is string => typeof x === 'string' && validIds.has(x)))];
        const title = typeof obj.t === 'string' ? obj.t.trim() : typeof obj.title === 'string' ? obj.title.trim() : '';
        const triage = Boolean(obj.tr ?? obj.triage);
        if (units.length > 0 || triage) return { title, units, triage };
      } catch {
        // ignore malformed assign param
      }
    }
  }

  const uParam = params.get('u');
  const trParam = params.get('tr');
  if (uParam !== null || trParam === '1') {
    const units = uParam
      ? [...new Set(uParam.split(',').map((s) => s.trim()).filter((id) => validIds.has(id)))]
      : [];
    const title = (params.get('t') ?? '').trim();
    const triage = trParam === '1' || trParam === 'true';
    if (units.length > 0 || triage) return { title, units, triage };
  }

  return null;
}

/** The lessons a lesson leans on, all the way down. */
function needsOf(lessonId: string, seen = new Set<string>()): Set<string> {
  for (const need of LESSON_NEEDS[lessonId] ?? []) if (!seen.has(need)) needsOf(need, seen.add(need));
  return seen;
}

/** bothChapters: enough of each chapter to try a question from it. */
interface Choice { units: PlanUnit[]; minutes: number; score: number; bothChapters: boolean }
const minutesOf = (units: PlanUnit[]) => units.reduce((s, u) => s + u.minutes, 0);

/**
 * The sets of whole lessons that are worth learning, the best first.
 *
 * A set is good when the mapped exams have many parts that it teaches completely, recent sittings counting double. The exam
 * asks for 3 questions with one from each chapter, so the score is of the best 3 places that such a choice allows. The square
 * root makes three questions half known better than one known well and two not at all, and a set that leaves a chapter
 * nearly empty loses half.
 * A lesson comes with what it leans on. Of a needed lesson the closing unit can stay out: it only puts techniques together.
 */
export function rankLessonSets(units: PlanUnit[], topics: TopicId[], bagrutByTopic: Record<TopicId, BagrutItem[]>, learned: Set<string>): Choice[] {
  const lessons = new Map<string, PlanUnit[]>();
  for (const u of units) lessons.set(u.lessonId, [...(lessons.get(u.lessonId) ?? []), u]);

  // The questions of each place in the exam. Papers of other programmes only stand in for a place that 572 papers do not show.
  const isMapped = (q: BagrutItem) => q.exam === '572' || q.exam === '582';
  const all = topics.flatMap((topic) => (bagrutByTopic[topic] ?? []).map((q) => ({ q, slot: Number(examSlot(q, topic)) }))).filter((x) => x.slot > 0 && x.q.parts);
  const mappedSlots = new Set(all.filter((x) => isMapped(x.q)).map((x) => x.slot));
  const questions = all.filter((x) => isMapped(x.q) || !mappedSlots.has(x.slot));
  const known = (part: string[], have: Set<string>) => part.length > 0 && part.every((id) => have.has(id) || learned.has(id) || (id.startsWith('sequences/') && !topics.includes('complex-sequences')));
  const coverage = (have: Set<string>) =>
    [1, 2, 3, 4, 5].map((slot) => {
      let sum = 0, of = 0;
      for (const { q, slot: s } of questions) {
        if (s !== slot) continue;
        of += q.weight ?? 1;
        sum += ((q.weight ?? 1) * q.parts!.filter((p) => known(p, have)).length) / q.parts!.length;
      }
      return of > 0 ? sum / of : 0;
    });
  const choice = (targets: string[]): Choice & { slots: number[] } => {
    const whole = new Set(targets), open = new Set(targets.flatMap((id) => [...needsOf(id)]));
    const chosen = units.filter((u) => whole.has(u.lessonId) || (open.has(u.lessonId) && u !== lessons.get(u.lessonId)!.at(-1)));
    const slots = coverage(new Set(chosen.map((u) => u.id)));
    const roots = slots.map(Math.sqrt);
    const bothChapters = Math.max(...slots.slice(0, 3)) >= 0.1 && Math.max(...slots.slice(3)) >= 0.1;
    let best = 0;
    for (const a of [0, 1, 2]) for (const b of [3, 4]) best = Math.max(best, roots[a] + roots[b] + roots.filter((_, i) => i !== a && i !== b).sort((x, y) => y - x).slice(0, picks - 2).reduce((s, x) => s + x, 0));
    // When the best 3 are even, the other places decide, and then plain use.
    return { units: chosen, minutes: minutesOf(chosen), slots, bothChapters, score: best * (bothChapters ? 1 : 0.5) + 0.05 * roots.reduce((s, r) => s + r, 0) + 1e-5 * chosen.reduce((s, u) => s + u.weight, 0) };
  };

  // In each topic only the sets that no shorter one beats. Then every combination of topics.
  const targetsOf = topics.map((topic) => {
    const ids = [...lessons].filter(([, list]) => list[0].topicId === topic && list[0].asked > 0).map(([id]) => id);
    const sets = Array.from({ length: 2 ** ids.length }, (_, mask) => ids.filter((_, i) => mask & (1 << i))).map((targets) => ({ targets, ...choice(targets) }));
    return sets.filter((a) => !sets.some((b) => b !== a && b.minutes <= a.minutes && b.score >= a.score && b.slots.every((x, i) => x >= a.slots[i]) && (b.minutes < a.minutes || b.score > a.score))).map((x) => x.targets);
  });
  let combined: string[][] = [[]];
  for (const sets of targetsOf) combined = combined.flatMap((before) => sets.map((targets) => [...before, ...targets]));
  return combined.map(choice).sort((a, b) => b.score - a.score || a.minutes - b.minutes);
}

/** Fills the time that whole lessons left over: the first units of the next lessons, for the topics in turn. Lessons that were never asked are last. */
export function addBeginnings(allUnits: PlanUnit[], chosen: PlanUnit[], budget: number): PlanUnit[] {
  const picked = new Set(chosen);
  const topics = [...new Set(allUnits.map((u) => u.topicId))];
  const lessons = new Map<string, PlanUnit[]>();
  for (const u of allUnits) lessons.set(u.lessonId, [...(lessons.get(u.lessonId) ?? []), u]);
  const missing = (id: string) => (lessons.get(id) ?? []).filter((u) => !picked.has(u));
  for (const asked of [true, false]) {
    // A short unit that was never asked does not slip in where an asked one was too long.
    if (!asked && allUnits.some((u) => u.asked > 0 && !picked.has(u))) break;
    for (;;) {
      const time = (topic: TopicId) => minutesOf([...picked].filter((u) => u.topicId === topic));
      const next = topics
        .flatMap((topic) => {
          const ready = [...lessons.values()].filter(([first]) => {
            const ofLesson = missing(first.lessonId);
            return first.topicId === topic && first.asked > 0 === asked && ofLesson.length > 0 && [...needsOf(first.lessonId)].every((id) => missing(id).every((u) => u === lessons.get(id)!.at(-1)));
          });
          const rank = (list: PlanUnit[]) => list.reduce((s, u) => s + u.weight, 0) / minutesOf(list);
          const best = ready.map((list) => missing(list[0].lessonId)).filter(([u]) => minutesOf([...picked]) + u.minutes <= budget).sort((a, b) => rank(b) - rank(a))[0];
          return best ? [{ unit: best[0], used: time(topic) }] : [];
        })
        .sort((a, b) => a.used - b.used)[0];
      if (!next) break;
      picked.add(next.unit);
    }
  }
  return allUnits.filter((u) => picked.has(u));
}

/** The last days get no new units, only a real question: one day in a week, two in two weeks. */
const daysForUnits = (days: number) => Math.max(1, days - Math.max(1, Math.floor(days / 7)));

/** The place of a question in the 572 exam. Papers with another numbering count by topic. */
const examSlot = (q: BagrutItem, topic: TopicId): string =>
  String(q.exam === '572' || q.exam === '582' ? q.n : (TOPIC_QUESTIONS[topic]?.[0] ?? topic));

export function buildSchedule(
  units: PlanUnit[],
  days: number,
  selectedTopics: TopicId[],
  bagrutByTopic: Record<TopicId, BagrutItem[]>,
  startDate = '',
  settled: string[] = [],
  minutesPerDay = Infinity,
): PlanDay[] {
  const safeDays = Math.max(1, Math.min(90, days));
  const lastUnitDay = daysForUnits(safeDays) - 1;
  const queue = [...units];

  const learned = new Set([...settled, ...units.map((u) => u.id)]);
  /** The background of a topic is not a reason to pass over a question. */
  const unitsIn = (q: BagrutItem) => [...new Set(q.parts?.flat())];
  const unknown = (q: BagrutItem) => unitsIn(q).filter((u) => !learned.has(u) && !u.startsWith('sequences/')).length;
  const usedBagrut = new Set<string>(settled.filter((k) => k.startsWith('bagrut:')).map((k) => k.slice('bagrut:'.length)));
  const everything = selectedTopics.flatMap((topic) => (bagrutByTopic[topic] ?? []).map((q) => ({ q, topic, slot: examSlot(q, topic) })));
  // Only questions that the student has learned at least half of. If they run out, any question is better than nothing at the end.
  const solvable = everything.filter(({ q }) => 2 * unknown(q) <= unitsIn(q).length && (!q.parts || unitsIn(q).some((u) => learned.has(u))));
  const timesAsked = new Map(everything.map((c) => [c.slot, 0]));
  // Questions solved before the plan was divided again still count as asked.
  for (const c of everything) if (usedBagrut.has(c.q.id)) timesAsked.set(c.slot, timesAsked.get(c.slot)! + 1);
  const chapterOf = (topic: TopicId) => (CHAPTER_B_TOPICS.includes(topic) ? 'ב' : 'א');
  const chaptersAsked = new Set(everything.filter((c) => usedBagrut.has(c.q.id)).map((c) => chapterOf(c.topic)));

  /** The places in the exam that were asked least so far. No place comes again before all the others had their turn. */
  const nextInTurn = (from = solvable) => {
    const left = from.filter((c) => !usedBagrut.has(c.q.id));
    const least = Math.min(...left.map((c) => timesAsked.get(c.slot)!));
    return left.filter((c) => timesAsked.get(c.slot) === least);
  };
  /** A question comes only from a topic with no units left in the queue, so its material always comes first. Between units it must be one the student learned all of. */
  const pickBagrut = (last: boolean): BagrutItem | null => {
    const free = (from = solvable) => nextInTurn(from).filter((c) => !queue.some((u) => u.topicId === c.topic));
    let ready = free().filter((c) => last || unknown(c.q) === 0);
    if (last && ready.length === 0) ready = free(everything);
    const newChapter = ready.filter((c) => !chaptersAsked.has(chapterOf(c.topic)));
    // Of these, the one with the least material that the student does not learn here.
    const pick = (newChapter.length > 0 ? newChapter : ready).reduce<(typeof ready)[number] | null>((best, c) => (!best || unknown(c.q) < unknown(best.q) ? c : best), null);
    if (!pick) return null;
    usedBagrut.add(pick.q.id);
    timesAsked.set(pick.slot, timesAsked.get(pick.slot)! + 1);
    chaptersAsked.add(chapterOf(pick.topic));
    return pick.q;
  };

  let lastQuestionDay = -2;
  const result: PlanDay[] = [];
  for (let d = 0; d < safeDays; d++) {
    // While there are new units, a question comes as soon as its topic is finished, but not on two days in a row.
    const isReviewDay = queue.length === 0 || d > lastUnitDay || (safeDays >= 4 && d - lastQuestionDay >= 2);
    const remaining = queue.reduce((s, u) => s + u.minutes, 0);
    // The last day for units takes all that is left, so a question joins it only if both fit.
    const noRoom = d === lastUnitDay && queue.length > 0 && remaining + EXAM_QUESTION_MINUTES > minutesPerDay;
    let bagrut = isReviewDay && safeDays > 1 && !noRoom ? pickBagrut(queue.length === 0) : null;
    if (bagrut) lastQuestionDay = d;

    // An even share of what is left, with the time of the questions that will join the units on the way.
    // The topic that ends the queue is asked about only after the units.
    const unitDaysLeft = Math.max(1, lastUnitDay - d + 1);
    const endTopic = queue.at(-1)?.topicId;
    const onTheWay = safeDays >= 4 ? new Set(nextInTurn().filter((c) => c.topic !== endTopic && unknown(c.q) === 0).map((c) => c.slot)).size : 0;
    const share = (remaining + (onTheWay + (bagrut ? 1 : 0)) * EXAM_QUESTION_MINUTES) / unitDaysLeft;
    const target = bagrut ? share - EXAM_QUESTION_MINUTES : Math.max(20, share);
    const dayUnits: PlanUnit[] = [];
    let unitMinutes = 0;
    const room = minutesPerDay - (bagrut ? EXAM_QUESTION_MINUTES : 0);
    /** A unit longer than a whole day still gets a day of its own. */
    const nextFits = () =>
      dayUnits.length === 0 ? !bagrut || queue[0].minutes <= room : unitMinutes + queue[0].minutes <= room && unitMinutes + queue[0].minutes / 2 <= target;
    while (queue.length > 0 && (d >= lastUnitDay || nextFits())) {
      const u = queue.shift()!;
      dayUnits.push(u);
      unitMinutes += u.minutes;
    }
    if (safeDays === 1) bagrut = pickBagrut(true);

    result.push({
      dayNumber: d + 1,
      dateLabel: formatDayOffset(startDate, d),
      units: dayUnits,
      bagrut,
      beyond: bagrut !== null && unknown(bagrut) > 0,
      totalMinutes: unitMinutes + (bagrut ? EXAM_QUESTION_MINUTES : 0),
    });
  }

  return result;
}

export interface StudySchedule {
  schedule: PlanDay[];
  units: PlanUnit[];
  /** all: every unit with all its practice. core: every unit, the core only. part: the time is too short even for that. */
  mode: 'all' | 'core' | 'part';
  /** Minutes a day that would be enough for the core of every unit, and for everything. 0 if even 8 hours are not. */
  coreNeeds: number;
  allNeeds: number;
  bothChapters: boolean;
}

/** Divides the units so that no day is longer than the student has, and says what had to be left out for that. */
export function planStudy(
  units: CatalogUnit[],
  { days, minutesPerDay, showAllUnits, topics, startDate = '', settled = [] }: Pick<SavedPlan, 'days' | 'minutesPerDay' | 'showAllUnits' | 'topics'> & Partial<SavedPlan>,
  bagrutByTopic: Record<TopicId, BagrutItem[]>,
): StudySchedule {
  const all = units.map((u): PlanUnit => ({ ...u, minutes: u.full }));
  const core = units.map((u): PlanUnit => ({ ...u, minutes: u.core }));
  const build = (list: PlanUnit[], limit: number) => buildSchedule(list, days, topics, bagrutByTopic, startDate, settled, limit);
  // One task that is longer than a day cannot be helped. Two together can.
  const fits = (plan: PlanDay[], limit: number) => plan.every((d) => d.totalMinutes <= limit || d.units.length + (d.bagrut ? 1 : 0) <= 1);
  const needs = (list: PlanUnit[]) => {
    const least = list.reduce((s, u) => s + u.minutes, 0) / daysForUnits(days);
    for (let m = Math.max(minutesPerDay, Math.floor(least / 10) * 10); m <= MAX_MINUTES_PER_DAY; m += 10) if (fits(build(list, m), m)) return m;
    return 0;
  };
  const allNeeds = needs(all), coreNeeds = needs(core);
  const result = (list: PlanUnit[], mode: StudySchedule['mode'], schedule = build(list, minutesPerDay)) => ({ schedule, units: list, mode, coreNeeds, allNeeds, bothChapters: true });
  if (allNeeds === minutesPerDay) return result(all, 'all');
  if (coreNeeds === minutesPerDay || showAllUnits) return result(core, 'core');

  // Units do not fill the days exactly, so less is chosen until every day keeps to the limit.
  const time = daysForUnits(days) * minutesPerDay;
  const largest = (choose: (budget: number) => PlanUnit[]) => {
    for (let budget = time; budget > 10; budget *= 0.97) {
      const chosen = choose(budget);
      if (chosen.length > 0 && fits(build(chosen, minutesPerDay), minutesPerDay)) return chosen;
    }
    return [];
  };
  // As many whole lessons as possible first, so that a beginning never takes the place of one.
  const sets = rankLessonSets(core, topics, bagrutByTopic, new Set(settled));
  const whole = largest((budget) => sets.find((c) => c.minutes <= budget)?.units ?? []);
  const chosen = largest((budget) => addBeginnings(core, whole, Math.max(budget, minutesOf(whole))));
  return { ...result(chosen.length > 0 ? chosen : core.slice(0, 1), 'part'), bothChapters: sets.some((c) => c.units === whole && c.bothChapters) };
}

/** Units finished by the rule of the unit pages: the short test is passed. */
export function finishedUnits(catalog: CatalogUnit[]): Set<string> {
  return new Set(catalog.filter((u) => stateOf({ id: u.id, title: u.title, practice: [], quiz: u.quiz }).done).map((u) => u.id));
}

export default function StudyPlan({ catalog, bagrutByTopic }: Props) {
  const catalogMap = useMemo(() => new Map(catalog.map((u) => [u.id, u])), [catalog]);
  const validIds = useMemo(() => new Set(catalog.map((u) => u.id)), [catalog]);

  const [tab, setTab] = useState<'plan' | 'teacher'>('plan');
  const [plan, setPlan] = useState<SavedPlan>(DEFAULT_PLAN);
  const [hydrated, setHydrated] = useState(false);
  // Empty while rendering on the server: the page is built on another day than it is read.
  const [today, setToday] = useState('');
  const [lessonsDone, setLessonsDone] = useState<Set<string>>(new Set());

  // Assignment viewer state (when opened via ?u=... or previewed by teacher)
  const [activeAssignment, setActiveAssignment] = useState<AssignmentPayload | null>(null);

  // Teacher builder state
  const [assignTitle, setAssignTitle] = useState('');
  const [assignUnits, setAssignUnits] = useState<string[]>([]);
  const [assignTriage, setAssignTriage] = useState(false);
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');
  const [copied, setCopied] = useState(false);

  // Hydrate from localStorage, URL params, and site progress
  useEffect(() => {
    const now = todayISO();
    setToday(now);
    setPlan(loadSavedPlan(now));
    setLessonsDone(finishedUnits(catalog));
    const fromUrl = parseAssignmentFromUrl(validIds);
    if (fromUrl) setActiveAssignment(fromUrl);
    setHydrated(true);

    // A tab that stays open overnight has to move on to the next day.
    const refreshToday = () => setToday(todayISO());
    document.addEventListener('visibilitychange', refreshToday);
    const stop = onProgressChange(() => {
      setLessonsDone(finishedUnits(catalog));
    });
    return () => {
      document.removeEventListener('visibilitychange', refreshToday);
      stop();
    };
  }, [catalog, validIds]);

  // Persist plan changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
    } catch {
      // storage blocked or full
    }
  }, [plan, hydrated]);

  // Topic counts from catalog
  const topicUnitCounts = useMemo(() => {
    const counts: Partial<Record<TopicId, number>> = {};
    for (const u of catalog) {
      counts[u.topicId] = (counts[u.topicId] ?? 0) + 1;
    }
    return counts;
  }, [catalog]);

  // Validation for 572 exam rule
  const hasChapterA = plan.topics.some((t) => CHAPTER_A_TOPICS.includes(t));
  const hasChapterB = plan.topics.some((t) => CHAPTER_B_TOPICS.includes(t));
  const coverage = useMemo(() => describeCoverage(plan.topics), [plan.topics]);
  const hasComplexSeq = plan.topics.includes('complex-sequences');

  // Build eligible units for Tab 1
  const topicUnits = useMemo(() => {
    const orderedTopics: TopicId[] = [];
    for (const t of TOPICS) {
      if (!plan.topics.includes(t.id)) continue;
      // The background comes right before the topic that needs it, not before all the others.
      if (t.id === 'complex-sequences' && plan.includeSequencesBg) orderedTopics.push('sequences');
      orderedTopics.push(t.id);
    }
    return orderedTopics.flatMap((tid) => catalog.filter((u) => u.topicId === tid));
  }, [catalog, plan.topics, plan.includeSequencesBg]);
  const allPlanUnits = useMemo(() => topicUnits.filter((u) => !plan.known.includes(u.lessonId)), [topicUnits, plan.known]);
  /** The lessons to mark as known, by topic. */
  const knownChoices = useMemo(() => {
    const byTopic = new Map<TopicId, Map<string, string>>();
    for (const u of topicUnits) byTopic.set(u.topicId, (byTopic.get(u.topicId) ?? new Map<string, string>()).set(u.lessonId, u.lessonTitle));
    return [...byTopic].map(([topic, lessons]) => ({ topic, lessons: [...lessons] }));
  }, [topicUnits]);
  const knownCount = new Set(topicUnits.map((u) => u.lessonId).filter((id) => plan.known.includes(id))).size;

  const openPlanUnits = useMemo(() => {
    const settled = new Set(plan.settled);
    return allPlanUnits.filter((u) => !settled.has(u.id));
  }, [allPlanUnits, plan.settled]);

  const { schedule, units: scheduledUnits, mode, coreNeeds, allNeeds, bothChapters, halfHour } = useMemo(() => {
    // The page also knows about units outside the plan, for the exam questions.
    const settled = [...plan.settled, ...catalog.filter((u) => plan.known.includes(u.lessonId)).map((u) => u.id)];
    const now = planStudy(openPlanUnits, { ...plan, settled }, bagrutByTopic);
    const had = new Set(now.units.map((u) => u.id));
    const more = now.mode === 'part' ? planStudy(openPlanUnits, { ...plan, settled, minutesPerDay: plan.minutesPerDay + 30 }, bagrutByTopic).units : [];
    const has = new Set(more.map((u) => u.id));
    const titles = (units: CatalogUnit[]) => [...new Set(units.map((u) => u.lessonTitle))].join(', ');
    // More time can also change the choice, so what goes out is told too.
    const halfHour = more.length > had.size ? { units: more.length, adds: titles(more.filter((u) => !had.has(u.id))), drops: titles(now.units.filter((u) => !has.has(u.id))) } : null;
    return { ...now, halfHour };
  }, [catalog, openPlanUnits, plan.days, plan.minutesPerDay, plan.showAllUnits, plan.topics, bagrutByTopic, plan.startDate, plan.settled, plan.known]);
  /** What is not in the plan: whole lessons, and units of lessons that stop in the middle. */
  const leftOut = useMemo(() => {
    const planned = new Set(scheduledUnits.map((u) => u.id));
    const began = new Set([...scheduledUnits, ...allPlanUnits.filter((u) => plan.settled.includes(u.id))].map((u) => u.lessonId));
    const lessons = new Map<string, CatalogUnit[]>();
    for (const u of openPlanUnits) if (!planned.has(u.id)) lessons.set(u.lessonId, [...(lessons.get(u.lessonId) ?? []), u]);
    return [...lessons].map(([id, units]) => ({ id, title: units[0].lessonTitle, asked: units[0].asked, units, whole: !began.has(id) }));
  }, [scheduledUnits, openPlanUnits, allPlanUnits, plan.settled]);
  const longDays = schedule.filter((d) => d.totalMinutes > plan.minutesPerDay).length;

  const status = planStatus(plan, today);
  const isDone = (key: string) => Boolean(plan.checked[key]) || lessonsDone.has(key);
  const keysOf = (day: PlanDay) => [...day.units.map((u) => u.id), ...(day.bagrut ? [`bagrut:${day.bagrut.id}`] : [])];
  const doneKeys = schedule.flatMap(keysOf).filter(isDone);
  const pastDays = status.phase === 'active' ? schedule.slice(0, status.dayIndex) : schedule;
  const comingDays = schedule.slice(pastDays.length);
  const missedCount = pastDays.flatMap(keysOf).filter((key) => !isDone(key)).length;

  const planTotals = useMemo(() => {
    // What was finished before the plan was divided again still counts.
    const settled = allPlanUnits.length - openPlanUnits.length + plan.settled.filter((k) => k.startsWith('bagrut:')).length;
    let totalItems = settled;
    let doneItems = settled;
    let totalMins = 0;
    for (const day of schedule) {
      totalMins += day.totalMinutes;
      for (const u of day.units) {
        totalItems++;
        if (plan.checked[u.id] || lessonsDone.has(u.id)) doneItems++;
      }
      if (day.bagrut) {
        totalItems++;
        if (plan.checked[`bagrut:${day.bagrut.id}`]) doneItems++;
      }
    }
    const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;
    return { totalItems, doneItems, totalMins, pct };
  }, [schedule, plan.checked, plan.settled, allPlanUnits, openPlanUnits, lessonsDone]);

  // Plan handlers
  /** Choosing a range or a date starts the count again from today. */
  const restart = (days: number, examDate: string) => {
    setPlan((p) => ({
      ...p,
      examDate,
      days: clampDays(days),
      startDate: today,
      settled: status.dayIndex > 0 ? [...new Set([...p.settled, ...doneKeys])] : p.settled,
    }));
  };

  /** Changing the content in the middle of a plan must not put new units on days that have passed. */
  const changeContent = (change: (p: SavedPlan) => SavedPlan) => {
    setPlan((p) => change(status.dayIndex > 0 ? replan(p, today, doneKeys) : p));
  };

  const setDaysPreset = (d: number) => restart(d, '');

  const setExamDate = (iso: string) => {
    if (isDate(iso)) restart(daysBetween(today, iso), iso);
    else restart(status.daysLeft, '');
  };

  const toggleTopic = (tid: TopicId) => {
    changeContent((p) => {
      if (p.topics.includes(tid)) {
        return { ...p, topics: p.topics.filter((t) => t !== tid) };
      }
      if (p.topics.length >= picks) return p;
      return { ...p, topics: [...p.topics, tid] };
    });
  };

  const toggleChecked = (key: string) => {
    setPlan((p) => {
      const next = { ...p.checked };
      if (next[key]) delete next[key];
      else next[key] = true;
      return { ...p, checked: next };
    });
  };

  const resetPlan = () => {
    setPlan({ ...DEFAULT_PLAN, startDate: today });
    try {
      window.localStorage.removeItem(PLAN_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  // Teacher builder derived values
  const assignSet = useMemo(() => new Set(assignUnits), [assignUnits]);

  const toggleAssignUnit = (id: string) => {
    setAssignUnits((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleLessonUnits = (unitIds: string[]) => {
    const allIn = unitIds.every((id) => assignSet.has(id));
    if (allIn) {
      const remove = new Set(unitIds);
      setAssignUnits((prev) => prev.filter((id) => !remove.has(id)));
    } else {
      setAssignUnits((prev) => {
        const next = new Set(prev);
        for (const id of unitIds) next.add(id);
        return [...next];
      });
    }
  };

  const filteredCatalogByTopic = useMemo(() => {
    const q = search.trim().toLowerCase();
    const groups: {
      topic: (typeof TOPICS)[number];
      lessons: { lessonId: string; lessonTitle: string; units: CatalogUnit[] }[];
    }[] = [];

    for (const topic of TOPICS) {
      if (topicFilter !== 'all' && topic.id !== topicFilter) continue;
      const topicUnits = catalog.filter((u) => {
        if (u.topicId !== topic.id) return false;
        if (!q) return true;
        return (
          u.title.toLowerCase().includes(q) ||
          u.lessonTitle.toLowerCase().includes(q) ||
          topic.title.toLowerCase().includes(q)
        );
      });
      if (!topicUnits.length) continue;

      const byLesson = new Map<string, { lessonId: string; lessonTitle: string; units: CatalogUnit[] }>();
      for (const u of topicUnits) {
        let entry = byLesson.get(u.lessonId);
        if (!entry) {
          entry = { lessonId: u.lessonId, lessonTitle: u.lessonTitle, units: [] };
          byLesson.set(u.lessonId, entry);
        }
        entry.units.push(u);
      }
      groups.push({ topic, lessons: [...byLesson.values()] });
    }
    return groups;
  }, [catalog, search, topicFilter]);

  const assignTime = useMemo(
    () => timeOf(assignUnits.flatMap((id) => catalogMap.get(id) ?? []), assignTriage),
    [assignUnits, assignTriage, catalogMap],
  );

  const shareUrl = useMemo(() => {
    if (assignUnits.length === 0 && !assignTriage) return '';
    const params = new URLSearchParams();
    if (assignTitle.trim()) params.set('t', assignTitle.trim());
    if (assignUnits.length > 0) params.set('u', assignUnits.join(','));
    if (assignTriage) params.set('tr', '1');
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return `${origin}/plan/?${params.toString()}`;
  }, [assignTitle, assignUnits, assignTriage]);

  const whatsappUrl = useMemo(() => {
    if (!shareUrl) return '';
    const heading = assignTitle.trim() ? `משימת לימוד לשאלון 572: ${assignTitle.trim()}` : 'משימת לימוד לשאלון 572';
    const meta = `${countUnits(assignUnits.length)}${assignTriage ? ' + אימון זיהוי טכניקות (60 שניות)' : ''} · ${assignTime}`;
    const text = `${heading}\n${meta}\n${shareUrl}`;
    return shareMessage(text);
  }, [shareUrl, assignTitle, assignUnits.length, assignTriage, assignTime]);

  const copyShareUrl = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  const exitAssignmentView = (targetTab: 'plan' | 'teacher') => {
    setActiveAssignment(null);
    setTab(targetTab);
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState(null, '', '/plan/');
    }
  };

  // ---------- ASSIGNMENT CHECKLIST VIEW (for students opening a shared link) ----------
  if (activeAssignment) {
    const resolvedUnits = activeAssignment.units
      .map((id) => catalogMap.get(id))
      .filter((u): u is CatalogUnit => Boolean(u));
    const doneCount = resolvedUnits.filter((u) => lessonsDone.has(u.id)).length;
    const pct = resolvedUnits.length > 0 ? Math.round((doneCount / resolvedUnits.length) * 100) : 0;

    return (
      <div className="sp-root">
        <section className="sp-assign-view" aria-label="משימת לימוד">
          <div className="sp-assign-hero">
            <span className="sp-assign-kicker">
              משימת לימוד · {countUnits(resolvedUnits.length)} · {timeOf(resolvedUnits, activeAssignment.triage)}
            </span>
            <h2>{activeAssignment.title || 'משימת לימוד ממוקדת'}</h2>
            <p className="muted">
              השלימו את היחידות לפי הסדר. {UNIT_PATH} {TIME_NOTE}
            </p>
            {resolvedUnits.length > 0 && (
              <div>
                <div className="sp-summary-stats">
                  <strong>
                    הושלמו <span className="num">{doneCount}</span> מתוך <span className="num">{resolvedUnits.length}</span> (<span className="num">{pct}%</span>)
                  </strong>
                </div>
                <div className="sp-progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                  <div className="sp-progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            )}
          </div>

          {resolvedUnits.length > 0 && (
            <ol className="sp-assign-list">
              {resolvedUnits.map((u, idx) => {
                const done = lessonsDone.has(u.id);
                const topicTitle = TOPIC_MAP[u.topicId]?.title ?? u.topicId;
                return (
                  <li key={u.id} className={`sp-assign-row${done ? ' is-done' : ''}`} data-topic={u.topicId}>
                    <span className="sp-assign-status num" aria-label={done ? 'הושלם' : `יחידה ${idx + 1}`}>
                      {done ? '✓' : idx + 1}
                    </span>
                    <div className="sp-item-main">
                      <a className="sp-item-link" href={`/lessons/${u.id}/`}>
                        {u.title}
                      </a>
                      <div className="sp-item-sub">
                        <span className="sp-topic-dot" aria-hidden="true" />
                        <span>{topicTitle}</span>
                        <span>·</span>
                        <span>{u.lessonTitle}</span>
                        <span>·</span>
                        <span>{timeOf([u])}</span>
                        {done && <span className="sp-site-done">הושלם</span>}
                      </div>
                    </div>
                    <a className={done ? 'btn' : 'btn btn-primary'} href={`/lessons/${u.id}/`}>
                      {done ? 'חזרה ליחידה' : 'התחלת יחידה'}
                    </a>
                  </li>
                );
              })}
            </ol>
          )}

          {activeAssignment.triage && (
            <div className="sp-triage-card">
              <div>
                <h3>אימון זיהוי טכניקות (60 שניות)</h3>
                <p>תרגול מהיר של זיהוי שיטת הפתרון הנכונה לשאלות 572 לפני שמתחילים לחשב.</p>
              </div>
              <a className="btn btn-primary" href="/triage/">
                לאימון זיהוי טכניקות
              </a>
            </div>
          )}

          <div className="sp-assign-footer">
            <button type="button" className="btn" onClick={() => exitAssignmentView('plan')}>
              לתוכנית האישית לבגרות
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => exitAssignmentView('teacher')}>
              יצירת משימה חדשה
            </button>
          </div>
        </section>
      </div>
    );
  }

  const dayCard = (day: PlanDay) => {
    const totalInDay = day.units.length + (day.bagrut ? 1 : 0);
    const doneInDay =
      day.units.filter((u) => plan.checked[u.id] || lessonsDone.has(u.id)).length +
      (day.bagrut && plan.checked[`bagrut:${day.bagrut.id}`] ? 1 : 0);
    const dayComplete = totalInDay > 0 && doneInDay === totalInDay;
    const isToday = today !== '' && status.phase === 'active' && day.dayNumber === status.dayIndex + 1;

    return (
      <article key={day.dayNumber} aria-current={isToday ? 'date' : undefined} className={`sp-day${dayComplete ? ' is-complete' : ''}${isToday ? ' is-today' : ''}`}>
        <header className="sp-day-head">
          <div className="sp-day-title">
            <h3>יום <span className="num">{day.dayNumber}</span></h3>
            <span className="sp-day-date num">{day.dateLabel}</span>
            {isToday && <span className="sp-today">היום</span>}
            {day.bagrut && day.units.length === 0 && (
              <span className="sp-bagrut-tag">יום חזרה ותרגול בגרות</span>
            )}
          </div>
          <div className="sp-day-meta">
            <span className="num">בערך {day.totalMinutes} דק&apos;</span>
            <span className={dayComplete ? 'sp-day-done-badge num' : 'num'}>
              {doneInDay}/{totalInDay}
            </span>
          </div>
        </header>

        {day.units.length > 0 && (
          <ul className="sp-day-items">
            {day.units.map((u) => {
              const doneOnSite = lessonsDone.has(u.id);
              const isChecked = Boolean(plan.checked[u.id]) || doneOnSite;
              const topicTitle = TOPIC_MAP[u.topicId]?.title ?? u.topicId;

              return (
                <li
                  key={u.id}
                  className={`sp-item${isChecked ? ' is-checked' : ''}`}
                  data-topic={u.topicId}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleChecked(u.id)}
                    aria-label={`סימון ${u.title} כהושלם`}
                  />
                  <div className="sp-item-main">
                    <a className="sp-item-link" href={`/lessons/${u.id}/`}>
                      {u.title}
                    </a>
                    <div className="sp-item-sub">
                      <span className="sp-topic-dot" aria-hidden="true" />
                      <span>{topicTitle}</span>
                      <span>·</span>
                      <span>{u.lessonTitle}</span>
                      {doneOnSite && <span className="sp-site-done">הושלם באתר</span>}
                    </div>
                    {mode !== 'all' && (
                      <div className="sp-item-sub">
                        <span>הליבה: {coreOf(u)}.</span>
                        {u.full - u.core >= 5 && <span>תוספת: עוד כ <span className="num">{u.full - u.core}</span> דק&apos;</span>}
                      </div>
                    )}
                  </div>
                  <span className="sp-item-mins num">{u.minutes} דק&apos;</span>
                </li>
              );
            })}
          </ul>
        )}

        {day.bagrut && (
          <div
            className={`sp-bagrut${plan.checked[`bagrut:${day.bagrut.id}`] ? ' is-checked' : ''}`}
          >
            <input
              type="checkbox"
              checked={Boolean(plan.checked[`bagrut:${day.bagrut.id}`])}
              onChange={() => toggleChecked(`bagrut:${day.bagrut!.id}`)}
              aria-label={`סימון שאלת בגרות ${day.bagrut.sittingLabel} שאלה ${day.bagrut.n}`}
            />
            <div className="sp-item-main">
              <div>
                <span className="sp-bagrut-tag">שאלת בגרות לחזרה</span>
                <strong>
                  {day.bagrut.sittingLabel} · שאלון <span className="num">{day.bagrut.exam}</span> · שאלה{' '}
                  <span className="num">{day.bagrut.n}</span>
                </strong>
              </div>
              <span className="muted" style={{ fontSize: '.875rem' }}>
                פתרו במחברת ובדקו מול הפתרון המפורט (כ <span className="num">{EXAM_QUESTION_MINUTES}</span> דק&apos;, כמו בבחינה).
                {day.beyond && ' יש בה גם חומר שלא נמצא בתוכנית. פתרו את הסעיפים שלמדתם, ואת השאר קראו בפתרון.'}
              </span>
            </div>
            <div className="sp-bagrut-links">
              <a
                className="sp-mini-link"
                href={day.bagrut.examUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                שאלון (PDF)
              </a>
              <a
                className="sp-mini-link"
                href={day.bagrut.solutionUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                פתרון מפורט
              </a>
            </div>
          </div>
        )}
      </article>
    );
  };

  // ---------- MAIN TWO-TAB VIEW ----------
  return (
    <div className="sp-root">
      <div className="sp-tabs" role="tablist" aria-label="מצבי תכנון ושיתוף">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'plan'}
          className="sp-tab"
          onClick={() => setTab('plan')}
        >
          תוכנית אישית לבגרות
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'teacher'}
          className="sp-tab"
          onClick={() => setTab('teacher')}
        >
          מצב מורה / שיתוף משימה
        </button>
      </div>

      {tab === 'plan' ? (
        <div className="sp-panel" role="tabpanel" aria-label="תוכנית אישית לבגרות">
          {/* Step A: Days until exam */}
          <section className="sp-step">
            <div className="sp-step-head">
              <h2>שלב 1: כמה ימים נשארו עד הבחינה?</h2>
              <span className="sp-step-meta">
                {status.phase === 'exam-passed' ? 'תאריך הבחינה עבר'
                  : status.phase === 'exam-today' ? 'הבחינה היום'
                  : status.daysLeft < 1 ? 'התוכנית הסתיימה'
                  : status.daysLeft === 1 ? 'נשאר יום אחד'
                  : <>נשארו <strong className="num">{status.daysLeft}</strong> ימים</>}
              </span>
            </div>
            <div className="sp-days-row">
              <div className="sp-presets" role="group" aria-label="טווחי זמן מהירים">
                {DAY_PRESETS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className="chip"
                    aria-pressed={plan.days === d && !plan.examDate && status.dayIndex === 0}
                    onClick={() => setDaysPreset(d)}
                  >
                    <span className="num">{d}</span> ימים
                  </button>
                ))}
              </div>
              <div className="sp-date-field">
                <label htmlFor="sp-exam-date">או תאריך בחינה:</label>
                <input
                  id="sp-exam-date"
                  type="date"
                  min={today || undefined}
                  value={plan.examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Time per day */}
          <section className="sp-step">
            <div className="sp-step-head">
              <h2>שלב 2: כמה זמן יש לכם ביום?</h2>
            </div>
            <div className="sp-presets" role="group" aria-label="זמן לימוד ביום">
              {MINUTES_PRESETS.map((m) => (
                <button
                  key={m}
                  type="button"
                  className="chip"
                  aria-pressed={plan.minutesPerDay === m}
                  onClick={() => changeContent((p) => ({ ...p, minutesPerDay: m }))}
                >
                  {m === 60 ? 'שעה' : m === 90 ? 'שעה וחצי' : m === 120 ? 'שעתיים' : m > 120 ? <><span className="num">{m / 60}</span> שעות</> : <><span className="num">{m}</span> דקות</>}
                </button>
              ))}
            </div>
            <p className="muted sp-time-note">
              {mode === 'all'
                ? 'הזמן ליד כל יחידה הוא הערכה לכל היחידה: הסבר, סרטון, פתרון משותף, תרגול ומבחן קצר.'
                : 'הזמן ליד כל יחידה הוא הערכה לליבה בלבד: הסבר, חלק מהתרגול ומבחן קצר. הסרטון, הפתרון המשותף ושאר התרגול לא כלולים בו.'}{' '}
              שאלת בגרות מלאה היא כ <span className="num">{EXAM_QUESTION_MINUTES}</span> דקות.
            </p>
          </section>

          {/* Step B: Pick 3 target topics */}
          <section className="sp-step">
            <div className="sp-step-head">
              <h2>שלב 3: בחרו {picks} נושאי יעד לבחינה</h2>
              <span className="sp-step-meta">
                נבחרו <strong className="num">{plan.topics.length}</strong> מתוך <span className="num">{picks}</span>
              </span>
            </div>
            <p className="muted">
              בשאלון 572 עונים על {picks} שאלות מתוך 5 · לפחות שאלה אחת מפרק א ולפחות שאלה אחת מפרק ב.
            </p>

            <div className="sp-chapters">
              <div className="sp-chapter-box">
                <h3 className="sp-chapter-title">פרק א (גאומטריה, וקטורים ומרוכבים)</h3>
                <div className="sp-topic-grid">
                  {CHAPTER_A_TOPICS.map((tid) => {
                    const t = TOPIC_MAP[tid];
                    const selected = plan.topics.includes(tid);
                    const disabled = !selected && plan.topics.length >= picks;
                    return (
                      <button
                        key={tid}
                        type="button"
                        className="sp-topic-btn"
                        data-topic={tid}
                        aria-pressed={selected}
                        disabled={disabled}
                        onClick={() => toggleTopic(tid)}
                      >
                        <span className="sp-topic-name">{t.title}</span>
                        <span className="sp-topic-sub num">{topicUnitCounts[tid] ?? 0} יחידות</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sp-chapter-box">
                <h3 className="sp-chapter-title">פרק ב (חדו&quot;א וגדילה ודעיכה)</h3>
                <div className="sp-topic-grid">
                  {CHAPTER_B_TOPICS.map((tid) => {
                    const t = TOPIC_MAP[tid];
                    const selected = plan.topics.includes(tid);
                    const disabled = !selected && plan.topics.length >= picks;
                    return (
                      <button
                        key={tid}
                        type="button"
                        className="sp-topic-btn"
                        data-topic={tid}
                        aria-pressed={selected}
                        disabled={disabled}
                        onClick={() => toggleTopic(tid)}
                      >
                        <span className="sp-topic-name">{t.title}</span>
                        <span className="sp-topic-sub num">{topicUnitCounts[tid] ?? 0} יחידות</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live validation pill */}
            {plan.topics.length === 0 ? (
              <div className="sp-pill sp-pill-warn" role="status">
                בחרו נושאים כדי לבנות לוח יומי: עד {picks}, ולפחות אחד מכל פרק.
              </div>
            ) : !hasChapterA || !hasChapterB ? (
              <div className="sp-pill sp-pill-bad" role="status">
                שימו לב לכלל הבחינה: חובה לבחור לפחות נושא אחד מפרק א ולפחות נושא אחד מפרק ב.
              </div>
            ) : (
              <div className={`sp-pill ${coverage.enough ? 'sp-pill-good' : 'sp-pill-warn'}`} role="status">
                {coverage.text}
              </div>
            )}
            {coverage.notes.map((note) => (
              <p key={note} className="muted sp-coverage-note">{note}</p>
            ))}

            {/* Automatic background note for complex-sequences */}
            {hasComplexSeq && (
              <div className="sp-bg-note">
                <p>
                  <strong>רקע נדרש למרוכבים בסדרה הנדסית:</strong> שאלות משולבות נשענות על נוסחאות{' '}
                  <a href="/topics/sequences/">סדרות הנדסיות</a> (חומר מ 571).
                </p>
                <label className="sp-check-inline">
                  <input
                    type="checkbox"
                    checked={plan.includeSequencesBg}
                    onChange={(e) => changeContent((p) => ({ ...p, includeSequencesBg: e.target.checked }))}
                  />
                  <span>לשלב יחידות רקע בסדרות הנדסיות לפני הנושא</span>
                </label>
              </div>
            )}
            {knownChoices.length > 0 && (
              <details className="sp-known">
                <summary>
                  מה אתם כבר יודעים?{knownCount > 0 && <> סימנתם <span className="num">{knownCount}</span></>}
                </summary>
                <p className="muted">סמנו שיעורים שאתם כבר יודעים. הם לא ייכנסו לתוכנית, והזמן יעבור למה שחסר.</p>
                {knownChoices.map(({ topic, lessons }) => (
                  <fieldset key={topic}>
                    <legend>{TOPIC_MAP[topic].title}</legend>
                    {lessons.map(([id, title]) => (
                      <label key={id} className="sp-check-inline">
                        <input
                          type="checkbox"
                          checked={plan.known.includes(id)}
                          onChange={() => changeContent((p) => ({ ...p, known: p.known.includes(id) ? p.known.filter((x) => x !== id) : [...p.known, id] }))}
                        />
                        <span>{title}</span>
                      </label>
                    ))}
                  </fieldset>
                ))}
              </details>
            )}
          </section>

          {/* Summary & Controls */}
          {plan.topics.length > 0 && (
            <>
              <div className="sp-summary-bar">
                <div style={{ flex: '1 1 18rem' }}>
                  <div className="sp-summary-stats">
                    <span>
                      <strong>{countUnits(scheduledUnits.length)}</strong> בתוכנית
                    </span>
                    <span>·</span>
                    <span>
                      סה&quot;כ כ <strong className="num">{Math.round(planTotals.totalMins / Math.max(1, plan.days))}</strong> דק&apos; ביום בממוצע
                    </span>
                    <span>·</span>
                    <span>
                      התקדמות: <strong className="num">{planTotals.doneItems}/{planTotals.totalItems}</strong> (<span className="num">{planTotals.pct}%</span>)
                    </span>
                  </div>
                  <div className="sp-progress-track" role="progressbar" aria-valuenow={planTotals.pct} aria-valuemin={0} aria-valuemax={100}>
                    <div className="sp-progress-fill" style={{ width: `${planTotals.pct}%` }} />
                  </div>
                  {openPlanUnits.length > 0 && (
                    <div className="sp-fit">
                      {mode === 'all' ? (
                        <p>יש מספיק זמן לכל היחידות, עם כל התרגול.</p>
                      ) : mode === 'core' && coreNeeds === plan.minutesPerDay ? (
                        <p>
                          <strong>כל היחידות נכנסות, אבל לא כל התרגול.</strong> לכל יחידה קבענו ליבה, וזה הזמן שמופיע כאן. כל השאר, כולל הסרטון והפתרון המשותף, הוא תוספת אם נשאר לכם זמן.{' '}
                          {allNeeds > 0
                            ? <>כדי להספיק גם את התוספות צריך כ <span className="num">{allNeeds}</span> דקות ביום.</>
                            : 'גם 8 שעות ביום לא יספיקו לכל התוספות.'}
                        </p>
                      ) : (
                        <p>
                          <strong>הזמן שקבעתם לא מספיק לכל החומר.</strong>{' '}
                          {mode === 'part' ? (
                            <>
                              בחרנו <span className="num">{scheduledUnits.length}</span> יחידות מתוך <span className="num">{openPlanUnits.length}</span>. הן מקרבות אתכם ל {picks} שאלות משני הפרקים, לפי מה שהופיע הכי הרבה בבחינות שמיפינו, עם מה שצריך ללמוד לפני כן. מה שהופיע בעבר לא מבטיח מה יופיע בבחינה שלכם. בכל יחידה קבענו ליבה. כל השאר, כולל הסרטון והפתרון המשותף, הוא תוספת.
                            </>
                          ) : (
                            <>
                              מוצגות כל <span className="num">{openPlanUnits.length}</span> היחידות, ולכן הימים ארוכים ממה שקבעתם.
                            </>
                          )}{' '}
                          {coreNeeds > 0
                            ? <>כדי להספיק את הליבה של כל היחידות צריך כ <span className="num">{coreNeeds}</span> דקות ביום.</>
                            : 'גם 8 שעות ביום לא יספיקו לליבה של כל היחידות.'}{' '}
                          <button
                            type="button"
                            className="sp-link-btn"
                            onClick={() => changeContent((p) => ({ ...p, showAllUnits: !p.showAllUnits }))}
                          >
                            {mode === 'part' ? 'הצגת כל היחידות' : 'חזרה ליחידות שנכנסות בזמן'}
                          </button>
                        </p>
                      )}
                      {mode === 'part' && coverage.enough && !bothChapters && (
                        <p>
                          בזמן הזה אפשר להתכונן היטב רק לשאלות מפרק אחד, ובבחינה צריך לענות על שאלה מכל פרק. כדאי להוסיף זמן, או לסמן בשלב 3 שיעורים שאתם כבר יודעים.
                        </p>
                      )}
                      {mode === 'part' && halfHour && (
                        <p>
                          עם עוד חצי שעה ביום ייכנסו <span className="num">{halfHour.units}</span> יחידות במקום <span className="num">{scheduledUnits.length}</span>. יתווספו יחידות מהשיעורים: {halfHour.adds}.
                          {halfHour.drops && ` ייצאו יחידות מהשיעורים: ${halfHour.drops}.`}
                        </p>
                      )}
                      {longDays > 0 && !(mode === 'core' && coreNeeds !== plan.minutesPerDay) && (
                        <p>
                          {longDays === 1 ? 'יום אחד ארוך' : <><span className="num">{longDays}</span> ימים ארוכים</>} ממה שקבעתם, כי יש {longDays === 1 ? 'בו' : 'בכל אחד מהם'} משימה אחת ארוכה, למשל שאלת בגרות מלאה. אפשר לחלק אותה לשני ימים.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="sp-summary-actions">
                  <button type="button" className="btn" onClick={resetPlan}>
                    איפוס תוכנית
                  </button>
                </div>
              </div>

              {mode === 'part' && leftOut.length > 0 && (
                <details className="sp-left-out" open>
                  <summary>מה לא נכנס לתוכנית, ולמה</summary>
                  <ul>
                    {leftOut.map((l) => (
                      <li key={l.id}>
                        {l.whole ? <a href={`/lessons/${l.id}/`}>{l.title}</a> : (
                          <>
                            {l.title}, רק חלק מהיחידות:{' '}
                            {l.units.map((u, i) => <span key={u.id}>{i > 0 && ', '}<a href={`/lessons/${u.id}/`}>{u.title}</a></span>)}
                          </>
                        )}
                        <span className="muted">
                          {l.asked === 0 ? 'לא הופיע בשאלות שמיפינו, ולכן הוא אחרון בתור. הוא עדיין בתוכנית הלימודים ויכול להופיע.'
                            : <>הופיע ב <span className="num">{l.asked}</span> מהשאלות שמיפינו. אין מספיק זמן: הליבה שחסרה היא כ <span className="num">{l.units.reduce((s, u) => s + u.core, 0)}</span> דקות.</>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              )}

              {/* Where the plan stands today */}
              {status.phase !== 'active' ? (
                <div className="sp-now" role="status">
                  <p>
                    {status.phase === 'exam-today' ? 'הבחינה היום, ולכן אין כאן משימות חדשות. בהצלחה.'
                      : status.phase === 'exam-passed' ? 'תאריך הבחינה עבר. הסימונים שלכם נשמרו. לתוכנית חדשה בחרו בשלב 1 תאריך או מספר ימים.'
                      : status.daysLeft > 0 ? 'ימי התוכנית נגמרו ויש עוד זמן עד הבחינה. אפשר לחלק את מה שנשאר על הימים האלה.'
                      : 'ימי התוכנית נגמרו. כדי להמשיך בחרו בשלב 1 תאריך או מספר ימים. מה שסימנתם לא יחזור.'}
                  </p>
                  {status.phase === 'ended' && status.daysLeft > 0 && (
                    <button type="button" className="btn" onClick={() => setPlan((p) => replan(p, today, doneKeys))}>
                      חלוקה מחדש מהיום
                    </button>
                  )}
                </div>
              ) : missedCount > 0 && (
                <div className="sp-now" role="status">
                  <p>
                    {missedCount === 1 ? 'משימה אחת מהימים שעברו עוד לא סומנה.' : <><span className="num">{missedCount}</span> משימות מהימים שעברו עוד לא סומנו.</>}{' '}
                    אפשר לסמן אותן ברשימת הימים שעברו, או לחלק את כל מה שנשאר על הימים שנותרו.
                  </p>
                  <button type="button" className="btn" onClick={() => setPlan((p) => replan(p, today, doneKeys))}>
                    חלוקה מחדש מהיום
                  </button>
                </div>
              )}

              {status.phase === 'active' && <p className="muted sp-path">{UNIT_PATH}</p>}

              {/* Day-by-day checklist */}
              <div className="sp-days-list">
                {pastDays.length > 0 && (
                  <details className="sp-past">
                    <summary>
                      {status.phase === 'active' ? 'ימים שעברו' : 'ימי התוכנית'} (<span className="num">{pastDays.length}</span>)
                    </summary>
                    <div className="sp-days-list">{pastDays.map(dayCard)}</div>
                  </details>
                )}
                {comingDays.map(dayCard)}
              </div>
            </>
          )}
        </div>
      ) : (
        /* ---------- TAB 2: TEACHER ASSIGNMENT BUILDER ---------- */
        <div className="sp-panel" role="tabpanel" aria-label="מצב מורה ושיתוף משימה">
          <div className="sp-builder-grid">
            <div className="sp-panel">
              <div className="sp-controls-bar">
                <div className="sp-input-row">
                  <div className="sp-text-field">
                    <label htmlFor="sp-assign-title">כותרת המשימה (לא חובה)</label>
                    <input
                      id="sp-assign-title"
                      type="text"
                      style={{ direction: 'rtl', textAlign: 'right' }}
                      placeholder="לדוגמה: שיעורי בית · מרוכבים"
                      value={assignTitle}
                      onChange={(e) => setAssignTitle(e.target.value)}
                    />
                  </div>
                  <div className="sp-text-field">
                    <label htmlFor="sp-assign-search">חיפוש יחידה או שיעור</label>
                    <input
                      id="sp-assign-search"
                      type="search"
                      placeholder="הקלידו נושא, שיעור או טכניקה..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>

                <label className="sp-check-inline">
                  <input
                    type="checkbox"
                    checked={assignTriage}
                    onChange={(e) => setAssignTriage(e.target.checked)}
                  />
                  <span>כולל אימון זיהוי טכניקות (60 שניות)</span>
                </label>

                <div className="sp-filter-chips" role="group" aria-label="סינון לפי נושא">
                  <button
                    type="button"
                    className="chip"
                    aria-pressed={topicFilter === 'all'}
                    onClick={() => setTopicFilter('all')}
                  >
                    כל הנושאים
                  </button>
                  {TOPICS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className="chip"
                      aria-pressed={topicFilter === t.id}
                      onClick={() => setTopicFilter(t.id)}
                    >
                      {t.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sp-catalog">
                {filteredCatalogByTopic.length === 0 ? (
                  <div className="card">
                    <p className="muted">לא נמצאו יחידות שמתאימות לחיפוש.</p>
                  </div>
                ) : (
                  filteredCatalogByTopic.map(({ topic, lessons }) => (
                    <section key={topic.id} className="sp-cat-topic" data-topic={topic.id}>
                      <header className="sp-cat-topic-head">
                        <h3>{topic.title}</h3>
                        <span className="muted num">
                          {lessons.reduce((s, l) => s + l.units.filter((u) => assignSet.has(u.id)).length, 0)}/
                          {lessons.reduce((s, l) => s + l.units.length, 0)} נבחרו
                        </span>
                      </header>
                      {lessons.map((lesson) => {
                        const lessonIds = lesson.units.map((u) => u.id);
                        const allSelected = lessonIds.every((id) => assignSet.has(id));
                        return (
                          <div key={lesson.lessonId} className="sp-cat-lesson">
                            <div className="sp-cat-lesson-head">
                              <span className="sp-cat-lesson-title">{lesson.lessonTitle}</span>
                              <button
                                type="button"
                                className="sp-link-btn"
                                onClick={() => toggleLessonUnits(lessonIds)}
                              >
                                {allSelected ? 'ביטול בחירת השיעור' : 'בחירת כל השיעור'}
                              </button>
                            </div>
                            <ul className="sp-cat-units">
                              {lesson.units.map((u) => (
                                <li key={u.id} className="sp-cat-unit">
                                  <label>
                                    <span className="sp-cat-unit-left">
                                      <input
                                        type="checkbox"
                                        checked={assignSet.has(u.id)}
                                        onChange={() => toggleAssignUnit(u.id)}
                                      />
                                      <span>{u.title}</span>
                                    </span>
                                    <span className="muted">{timeOf([u])}</span>
                                  </label>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </section>
                  ))
                )}
              </div>
            </div>

            {/* Sticky Share Box */}
            <aside className="sp-share-card" aria-label="קישור לשיתוף המשימה">
              <h3>קישור מוכן לשיתוף</h3>
              <p className="muted" style={{ margin: 0 }}>
                ללא הרשמה וללא חשבון. כל תלמיד שפותח את הקישור רואה רשימת משימות מסודרת עם סימון התקדמות אישי.
              </p>

              <div className="sp-summary-stats">
                <strong>{countUnits(assignUnits.length)}</strong>
                <span>·</span>
                <span>{assignTime}</span>
                {assignTriage && <span>· כולל זיהוי טכניקות</span>}
              </div>
              <p className="muted" style={{ margin: 0, fontSize: '.9rem' }}>{TIME_NOTE}</p>

              {shareUrl ? (
                <>
                  <div className="sp-url-box ltr" aria-label="כתובת הקישור">
                    {shareUrl}
                  </div>
                  <div className="sp-share-actions">
                    <button type="button" className="btn btn-primary" onClick={copyShareUrl}>
                      העתקת קישור
                    </button>
                    {copied && <span className="sp-copied" role="status">הקישור הועתק ללוח</span>}
                    <a
                      className="btn"
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      שיתוף ב WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn btn-quiet"
                      onClick={() =>
                        setActiveAssignment({
                          title: assignTitle.trim(),
                          units: assignUnits,
                          triage: assignTriage,
                        })
                      }
                    >
                      תצוגה מקדימה לתלמיד
                    </button>
                    <button
                      type="button"
                      className="sp-link-btn"
                      onClick={() => {
                        setAssignUnits([]);
                        setAssignTriage(false);
                        setAssignTitle('');
                      }}
                    >
                      ניקוי בחירה
                    </button>
                  </div>
                </>
              ) : (
                <p className="muted" style={{ margin: 0 }}>
                  סמנו לפחות יחידה אחת מהרשימה (או אימון זיהוי טכניקות) כדי ליצור קישור לשיתוף.
                </p>
              )}
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}
