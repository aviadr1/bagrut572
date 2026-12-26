import { useEffect, useMemo, useState } from 'react';
import { TOPICS, type TopicId } from '../../data/curriculum';
import { getGuidedAll, getLessonsDone, onProgressChange } from '../../lib/progress';
import { stateOf } from '../../lib/unit-state';
import './StudyPlan.css';

export interface CatalogUnit {
  id: string;
  title: string;
  minutes: number;
  lessonId: string;
  lessonTitle: string;
  topicId: TopicId;
  /** Number of questions in the short test, 0 if there is none. */
  quiz: number;
}

export interface BagrutItem {
  id: string;
  sittingLabel: string;
  exam: string;
  n: number;
  examUrl: string;
  solutionUrl: string;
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
  units: CatalogUnit[];
  bagrut: BagrutItem | null;
  totalMinutes: number;
}

const PLAN_STORAGE_KEY = 'bagrut572:plan:v1';
const DAY_PRESETS = [3, 7, 14, 30] as const;
const CHAPTER_A_TOPICS: TopicId[] = ['analytic', 'vectors', 'space', 'complex', 'complex-sequences'];
const CHAPTER_B_TOPICS: TopicId[] = ['exp-log', 'growth'];
const EXAM_TOPIC_SET = new Set<TopicId>([...CHAPTER_A_TOPICS, ...CHAPTER_B_TOPICS]);

/** The order of the steps on a unit page (UnitView.astro). */
const UNIT_PATH = 'כל יחידה נפתחת בהסבר. אחריו סרטון, פתרון משותף, תרגול ומבחן קצר, לפי מה שיש ביחידה. יחידה מסומנת כאן לבד אחרי שעוברים את המבחן הקצר.';

/** A full question gets a third of the 2.5 hours of the exam. */
const EXAM_QUESTION_MINUTES = 50;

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
  const enough = questions.length >= 3 && questions.some((n) => n <= 3) && questions.some((n) => n >= 4);
  const list = questions.length === 1 ? `שאלה ${questions[0]}` : `שאלות ${questions.slice(0, -1).join(', ')} ו־${questions.at(-1)}`;
  const text = enough
    ? `לפי מבנה הבחינות שמיפינו, הבחירה מכסה את ${list}. זה מספיק ל־3 שאלות משני הפרקים.`
    : questions.length === 0
      ? 'לפי מבנה הבחינות שמיפינו, הבחירה עוד לא מכסה אף שאלה שלמה, וצריך 3.'
      : questions.length < 3
        ? `לפי מבנה הבחינות שמיפינו, הבחירה מכסה רק את ${list}, וצריך 3 שאלות.`
        : `לפי מבנה הבחינות שמיפינו, הבחירה מכסה את ${list}, אבל אין בה שאלה מפרק ב.`;
  const notes: string[] = [];
  if (topics.includes('complex') && topics.includes('complex-sequences')) notes.push('מספרים מרוכבים ומרוכבים בסדרה הנדסית הם אותה שאלה בבחינה, שאלה 3. כדאי ללמוד את שניהם, אבל הם נספרים פעם אחת.');
  if (topics.includes('vectors') && topics.includes('space')) notes.push('וקטורים והנדסת המרחב הם אותה שאלה בבחינה, שאלה 2. כדאי ללמוד את שניהם, אבל הם נספרים פעם אחת.');
  if (topics.includes('growth')) notes.push('גדילה ודעיכה נמצאת בתוכנית הלימודים ויכולה להופיע, אבל היא לא הייתה הנושא המרכזי של אף שאלה בבחינות 572 ו־582 שמיפינו. לכן היא לא נספרת כאן כשאלה.');
  if (!enough && topics.length > 0 && !topics.includes('exp-log')) notes.push('פונקציות מעריכיות ולוגריתמיות מכסות את שתי השאלות של פרק ב, 4 ו־5.');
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
  checked: {},
};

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
    const topics = Array.isArray(parsed.topics)
      ? parsed.topics.filter((t): t is TopicId => typeof t === 'string' && EXAM_TOPIC_SET.has(t as TopicId)).slice(0, 3)
      : DEFAULT_PLAN.topics;
    const includeSequencesBg = typeof parsed.includeSequencesBg === 'boolean' ? parsed.includeSequencesBg : true;
    const showAllUnits = typeof parsed.showAllUnits === 'boolean' ? parsed.showAllUnits : false;
    const checked: Record<string, true> = {};
    if (parsed.checked && typeof parsed.checked === 'object') {
      for (const [k, v] of Object.entries(parsed.checked)) {
        if (v === true) checked[k] = true;
      }
    }
    return { days, examDate, startDate, settled, topics, includeSequencesBg, showAllUnits, checked };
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

/** Pick a balanced subset of units when days are very short so daily blocks stay ~20-30 min. */
export function selectUnitsForBudget(allUnits: CatalogUnit[], days: number, showAll: boolean): { units: CatalogUnit[]; trimmed: boolean } {
  const targetMaxMinutes = Math.max(30, days * 32);
  const totalMinutes = allUnits.reduce((sum, u) => sum + u.minutes, 0);
  if (showAll || totalMinutes <= targetMaxMinutes) {
    return { units: allUnits, trimmed: false };
  }

  // Group by lesson, pick the opening unit together with the closing (combined/bagrut) unit of as many lessons as fit, then fill evenly.
  const byLesson = new Map<string, CatalogUnit[]>();
  for (const u of allUnits) {
    const arr = byLesson.get(u.lessonId) ?? [];
    arr.push(u);
    byLesson.set(u.lessonId, arr);
  }

  const picked = new Set<string>();
  let usedMinutes = 0;

  // All or nothing: a closing unit leans on the opening one, so it never comes alone.
  const tryAdd = (...units: CatalogUnit[]) => {
    const fresh = units.filter((u) => !picked.has(u.id));
    const minutes = fresh.reduce((sum, u) => sum + u.minutes, 0);
    if (usedMinutes + minutes > targetMaxMinutes && picked.size >= days) return;
    for (const u of fresh) picked.add(u.id);
    usedMinutes += minutes;
  };

  // The first lesson of every topic, then the second of every topic, so a short plan does not end inside the first topic.
  const byTopic = new Map<TopicId, CatalogUnit[][]>();
  for (const list of byLesson.values()) {
    byTopic.set(list[0].topicId, [...(byTopic.get(list[0].topicId) ?? []), list]);
  }
  const topicLessons = [...byTopic.values()];
  const rounds = Math.max(0, ...topicLessons.map((l) => l.length));

  // Pass 1: opening + closing unit of each lesson
  for (let round = 0; round < rounds; round++) {
    for (const lessons of topicLessons) {
      const list = lessons[round];
      if (list) tryAdd(list[0], list[list.length - 1]);
    }
  }
  // Pass 2: remaining units in order until budget reached, only in lessons that were already opened
  for (const u of allUnits) {
    if (usedMinutes >= targetMaxMinutes) break;
    const opening = byLesson.get(u.lessonId)![0];
    if (u === opening || picked.has(opening.id)) tryAdd(u);
  }

  const ordered = allUnits.filter((u) => picked.has(u.id));
  return { units: ordered, trimmed: ordered.length < allUnits.length };
}

/** The place of a question in the 572 exam. Papers with another numbering count by topic. */
const examSlot = (q: BagrutItem, topic: TopicId): string =>
  String(q.exam === '572' || q.exam === '582' ? q.n : (TOPIC_QUESTIONS[topic]?.[0] ?? topic));

export function buildSchedule(
  units: CatalogUnit[],
  days: number,
  selectedTopics: TopicId[],
  bagrutByTopic: Record<TopicId, BagrutItem[]>,
  startDate = '',
  settled: string[] = [],
): PlanDay[] {
  const safeDays = Math.max(1, Math.min(90, days));
  // The last days get no new units, only a real question: one day in a week, two in two weeks.
  const lastUnitDay = Math.max(0, safeDays - 1 - Math.max(1, Math.floor(safeDays / 7)));
  const queue = [...units];

  const usedBagrut = new Set<string>(settled.filter((k) => k.startsWith('bagrut:')).map((k) => k.slice('bagrut:'.length)));
  const candidates = selectedTopics.flatMap((topic) => (bagrutByTopic[topic] ?? []).map((q) => ({ q, topic, slot: examSlot(q, topic) })));
  const timesAsked = new Map(candidates.map((c) => [c.slot, 0]));
  // Questions solved before the plan was divided again still count as asked.
  for (const c of candidates) if (usedBagrut.has(c.q.id)) timesAsked.set(c.slot, timesAsked.get(c.slot)! + 1);
  const chapterOf = (topic: TopicId) => (CHAPTER_B_TOPICS.includes(topic) ? 'ב' : 'א');
  const chaptersAsked = new Set(candidates.filter((c) => usedBagrut.has(c.q.id)).map((c) => chapterOf(c.topic)));

  /** The places in the exam that were asked least so far. No place comes again before all the others had their turn. */
  const nextInTurn = () => {
    const left = candidates.filter((c) => !usedBagrut.has(c.q.id));
    const least = Math.min(...left.map((c) => timesAsked.get(c.slot)!));
    return left.filter((c) => timesAsked.get(c.slot) === least);
  };
  /** A question comes only from a topic with no units left in the queue, so its material always comes first. */
  const pickBagrut = (): BagrutItem | null => {
    const ready = nextInTurn().filter((c) => !queue.some((u) => u.topicId === c.topic));
    const pick = ready.find((c) => !chaptersAsked.has(chapterOf(c.topic))) ?? ready[0];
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
    let bagrut = isReviewDay && safeDays > 1 ? pickBagrut() : null;
    if (bagrut) lastQuestionDay = d;

    // An even share of what is left, with the time of the questions that will join the units on the way.
    // The topic that ends the queue is asked about only after the units.
    const remaining = queue.reduce((s, u) => s + u.minutes, 0);
    const daysForUnits = Math.max(1, lastUnitDay - d + 1);
    const endTopic = queue.at(-1)?.topicId;
    const onTheWay = safeDays >= 4 ? new Set(nextInTurn().filter((c) => c.topic !== endTopic).map((c) => c.slot)).size : 0;
    const share = (remaining + (onTheWay + (bagrut ? 1 : 0)) * EXAM_QUESTION_MINUTES) / daysForUnits;
    const target = bagrut ? share - EXAM_QUESTION_MINUTES : Math.max(20, share);
    const dayUnits: CatalogUnit[] = [];
    let unitMinutes = 0;
    while (queue.length > 0 && (d >= lastUnitDay || dayUnits.length === 0 || unitMinutes + queue[0].minutes / 2 <= target)) {
      const u = queue.shift()!;
      dayUnits.push(u);
      unitMinutes += u.minutes;
    }
    if (safeDays === 1) bagrut = pickBagrut();

    result.push({
      dayNumber: d + 1,
      dateLabel: formatDayOffset(startDate, d),
      units: dayUnits,
      bagrut,
      totalMinutes: unitMinutes + (bagrut ? EXAM_QUESTION_MINUTES : 0),
    });
  }

  return result;
}

/** Units finished by the rule of the unit pages: learned, and the short test passed. Reading the explanation is only the first step. */
export function finishedUnits(catalog: CatalogUnit[]): Set<string> {
  const learned = new Set([...getLessonsDone(), ...Object.keys(getGuidedAll())]);
  return new Set(catalog.filter((u) => learned.has(u.id) && stateOf({ id: u.id, title: u.title, practice: [], quiz: u.quiz }).done).map((u) => u.id));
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
  const allPlanUnits = useMemo(() => {
    const orderedTopics: TopicId[] = [];
    for (const t of TOPICS) {
      if (!plan.topics.includes(t.id)) continue;
      // The background comes right before the topic that needs it, not before all the others.
      if (t.id === 'complex-sequences' && plan.includeSequencesBg) orderedTopics.push('sequences');
      orderedTopics.push(t.id);
    }
    return orderedTopics.flatMap((tid) => catalog.filter((u) => u.topicId === tid));
  }, [catalog, plan.topics, plan.includeSequencesBg]);

  const openPlanUnits = useMemo(() => {
    const settled = new Set(plan.settled);
    return allPlanUnits.filter((u) => !settled.has(u.id));
  }, [allPlanUnits, plan.settled]);

  const { units: scheduledUnits, trimmed } = useMemo(
    () => selectUnitsForBudget(openPlanUnits, plan.days, plan.showAllUnits),
    [openPlanUnits, plan.days, plan.showAllUnits],
  );

  const schedule = useMemo(
    () => buildSchedule(scheduledUnits, plan.days, plan.topics, bagrutByTopic, plan.startDate, plan.settled),
    [scheduledUnits, plan.days, plan.topics, bagrutByTopic, plan.startDate, plan.settled],
  );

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
      if (p.topics.length >= 3) return p;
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

  const assignMinutes = useMemo(
    () => assignUnits.reduce((sum, id) => sum + (catalogMap.get(id)?.minutes ?? 0), 0) + (assignTriage ? 1 : 0),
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
    const meta = `${assignUnits.length} יחידות${assignTriage ? ' + אימון זיהוי טכניקות (60 שניות)' : ''} · כ־${assignMinutes} דקות`;
    const text = `${heading}\n${meta}\n${shareUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }, [shareUrl, assignTitle, assignUnits.length, assignTriage, assignMinutes]);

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
    const totalMinutes = resolvedUnits.reduce((s, u) => s + u.minutes, 0) + (activeAssignment.triage ? 1 : 0);
    const doneCount = resolvedUnits.filter((u) => lessonsDone.has(u.id)).length;
    const pct = resolvedUnits.length > 0 ? Math.round((doneCount / resolvedUnits.length) * 100) : 0;

    return (
      <div className="sp-root">
        <section className="sp-assign-view" aria-label="משימת לימוד">
          <div className="sp-assign-hero">
            <span className="sp-assign-kicker">
              משימת לימוד · <span className="num">{resolvedUnits.length}</span> יחידות · כ־<span className="num">{totalMinutes}</span> דקות
            </span>
            <h2>{activeAssignment.title || 'משימת לימוד ממוקדת'}</h2>
            <p className="muted">
              השלימו את היחידות לפי הסדר. {UNIT_PATH}
            </p>
            {resolvedUnits.length > 0 && (
              <div>
                <div className="sp-summary-stats">
                  <strong>
                    הושלמו <span className="num">{doneCount}</span> מתוך <span className="num">{resolvedUnits.length}</span> יחידות (<span className="num">{pct}%</span>)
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
                        <span className="num">כ־{u.minutes} דק&apos;</span>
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
            <span className="num">כ־{day.totalMinutes} דק&apos;</span>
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
                פתרו במחברת ובדקו מול הפתרון המפורט (כ־<span className="num">{EXAM_QUESTION_MINUTES}</span> דק&apos;, כמו בבחינה).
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

          {/* Step B: Pick 3 target topics */}
          <section className="sp-step">
            <div className="sp-step-head">
              <h2>שלב 2: בחרו 3 נושאי יעד לבחינה</h2>
              <span className="sp-step-meta">
                נבחרו <strong className="num">{plan.topics.length}</strong> מתוך <span className="num">3</span>
              </span>
            </div>
            <p className="muted">
              בשאלון 572 עונים על 3 שאלות מתוך 5 — לפחות שאלה אחת מפרק א ולפחות שאלה אחת מפרק ב.
            </p>

            <div className="sp-chapters">
              <div className="sp-chapter-box">
                <h3 className="sp-chapter-title">פרק א (גאומטריה, וקטורים ומרוכבים)</h3>
                <div className="sp-topic-grid">
                  {CHAPTER_A_TOPICS.map((tid) => {
                    const t = TOPIC_MAP[tid];
                    const selected = plan.topics.includes(tid);
                    const disabled = !selected && plan.topics.length >= 3;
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
                    const disabled = !selected && plan.topics.length >= 3;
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
                בחרו נושאים כדי לבנות לוח יומי: עד 3, ולפחות אחד מכל פרק.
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
                  <a href="/topics/sequences/">סדרות הנדסיות</a> (חומר מ־571).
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
          </section>

          {/* Summary & Controls */}
          {plan.topics.length > 0 && (
            <>
              <div className="sp-summary-bar">
                <div style={{ flex: '1 1 18rem' }}>
                  <div className="sp-summary-stats">
                    <span>
                      <strong><span className="num">{scheduledUnits.length}</span> יחידות</strong> מתוכננות
                    </span>
                    <span>·</span>
                    <span>
                      סה&quot;כ כ־<strong className="num">{Math.round(planTotals.totalMins / Math.max(1, plan.days))}</strong> דק&apos; ביום בממוצע
                    </span>
                    <span>·</span>
                    <span>
                      התקדמות: <strong className="num">{planTotals.doneItems}/{planTotals.totalItems}</strong> (<span className="num">{planTotals.pct}%</span>)
                    </span>
                  </div>
                  <div className="sp-progress-track" role="progressbar" aria-valuenow={planTotals.pct} aria-valuemin={0} aria-valuemax={100}>
                    <div className="sp-progress-fill" style={{ width: `${planTotals.pct}%` }} />
                  </div>
                  {trimmed && (
                    <p className="muted" style={{ margin: '.45rem 0 0', fontSize: '.9rem' }}>
                      בגלל טווח הזמן הקצר נבחרו <span className="num">{scheduledUnits.length}</span> יחידות ליבה מתוך{' '}
                      <span className="num">{allPlanUnits.length}</span> כדי לשמור על עומס יומי מאוזן.{' '}
                      <button
                        type="button"
                        className="sp-link-btn"
                        onClick={() => changeContent((p) => ({ ...p, showAllUnits: true }))}
                      >
                        הצגת כל היחידות
                      </button>
                    </p>
                  )}
                  {plan.showAllUnits && allPlanUnits.length > plan.days * 5 && (
                    <p className="muted" style={{ margin: '.45rem 0 0', fontSize: '.9rem' }}>
                      מוצגות כל <span className="num">{allPlanUnits.length}</span> היחידות.{' '}
                      <button
                        type="button"
                        className="sp-link-btn"
                        onClick={() => changeContent((p) => ({ ...p, showAllUnits: false }))}
                      >
                        חזרה למסלול ממוקד
                      </button>
                    </p>
                  )}
                </div>

                <div className="sp-summary-actions">
                  <button type="button" className="btn" onClick={resetPlan}>
                    איפוס תוכנית
                  </button>
                </div>
              </div>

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
                      placeholder="לדוגמה: שיעורי בית — מרוכבים"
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
                                    <span className="muted num">{u.minutes} דק&apos;</span>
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
                <strong><span className="num">{assignUnits.length}</span> יחידות</strong>
                <span>·</span>
                <span>כ־<strong className="num">{assignMinutes}</strong> דקות</span>
                {assignTriage && <span>· כולל זיהוי טכניקות</span>}
              </div>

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
                      שיתוף ב־WhatsApp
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
