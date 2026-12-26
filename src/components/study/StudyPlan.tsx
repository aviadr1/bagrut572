import { useEffect, useMemo, useState } from 'react';
import { TOPICS, type TopicId } from '../../data/curriculum';
import { getLessonsDone, onProgressChange } from '../../lib/progress';
import './StudyPlan.css';

export interface CatalogUnit {
  id: string;
  title: string;
  minutes: number;
  lessonId: string;
  lessonTitle: string;
  topicId: TopicId;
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

interface SavedPlan {
  days: number;
  examDate: string;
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
  if (topics.includes('growth')) notes.push('גדילה ודעיכה נמצאת בתוכנית הלימודים ויכולה להופיע, אבל היא לא הייתה הנושא המרכזי של אף שאלה בבחינות שמיפינו. לכן היא לא נספרת כאן כשאלה.');
  if (!enough && topics.length > 0 && !topics.includes('exp-log')) notes.push('פונקציות מעריכיות ולוגריתמיות מכסות את שתי השאלות של פרק ב, 4 ו־5.');
  return { questions, enough, text, notes };
}

const DEFAULT_PLAN: SavedPlan = {
  days: 14,
  examDate: '',
  topics: ['complex', 'complex-sequences', 'exp-log'],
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

function daysUntilDate(iso: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((target.getTime() - start.getTime()) / 86_400_000);
  if (diff < 1) return 1;
  return Math.min(diff, 90);
}

function formatDayOffset(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getDate()}.${d.getMonth() + 1}`;
}

function loadSavedPlan(): SavedPlan {
  if (typeof window === 'undefined') return DEFAULT_PLAN;
  try {
    const raw = window.localStorage.getItem(PLAN_STORAGE_KEY);
    if (!raw) return DEFAULT_PLAN;
    const parsed = JSON.parse(raw) as Partial<SavedPlan>;
    const days = typeof parsed.days === 'number' && parsed.days >= 1 && parsed.days <= 90 ? Math.round(parsed.days) : DEFAULT_PLAN.days;
    const examDate = typeof parsed.examDate === 'string' ? parsed.examDate : '';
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
    return { days, examDate, topics, includeSequencesBg, showAllUnits, checked };
  } catch {
    return DEFAULT_PLAN;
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

export function buildSchedule(
  units: CatalogUnit[],
  days: number,
  selectedTopics: TopicId[],
  bagrutByTopic: Record<TopicId, BagrutItem[]>,
): PlanDay[] {
  const safeDays = Math.max(1, Math.min(90, days));
  const buckets: CatalogUnit[][] = Array.from({ length: safeDays }, () => []);
  const bucketMins: number[] = Array.from({ length: safeDays }, () => 0);

  if (units.length > 0) {
    const totalMins = units.reduce((s, u) => s + u.minutes, 0);
    const idealPerDay = Math.max(20, totalMins / safeDays);

    let dayIdx = 0;
    for (let i = 0; i < units.length; i++) {
      const u = units[i];
      const remainingUnits = units.length - i;
      const remainingDays = safeDays - dayIdx;

      // Advance to next day when current day already has >= 1 unit and adding u would overshoot ideal
      if (
        dayIdx < safeDays - 1 &&
        buckets[dayIdx].length > 0 &&
        bucketMins[dayIdx] + u.minutes > idealPerDay * 1.15 &&
        remainingUnits >= remainingDays
      ) {
        dayIdx++;
      }
      buckets[dayIdx].push(u);
      bucketMins[dayIdx] += u.minutes;

      // If we still have plenty of days left and hit a clean ~25 min block, move on
      if (
        dayIdx < safeDays - 1 &&
        bucketMins[dayIdx] >= Math.min(28, idealPerDay) &&
        units.length - (i + 1) >= safeDays - (dayIdx + 1)
      ) {
        dayIdx++;
      }
    }
  }

  // Pair 1 real Bagrut question on review days (every 3rd day + final day, or empty trailing days)
  const usedBagrut = new Set<string>();
  const topicPool = selectedTopics.length > 0 ? selectedTopics : (['complex', 'exp-log'] as TopicId[]);
  let topicCursor = 0;

  const pickBagrut = (): BagrutItem | null => {
    for (let tries = 0; tries < topicPool.length; tries++) {
      const tid = topicPool[(topicCursor + tries) % topicPool.length];
      const list = bagrutByTopic[tid] ?? [];
      const candidate = list.find((q) => !usedBagrut.has(q.id));
      if (candidate) {
        usedBagrut.add(candidate.id);
        topicCursor = (topicCursor + tries + 1) % topicPool.length;
        return candidate;
      }
    }
    return null;
  };

  const result: PlanDay[] = [];
  for (let d = 0; d < safeDays; d++) {
    const dayUnits = buckets[d];
    const isReviewDay =
      dayUnits.length === 0 ||
      d === safeDays - 1 ||
      (safeDays >= 4 && (d + 1) % 3 === 0);
    const bagrut = isReviewDay ? pickBagrut() : null;
    const totalMinutes = dayUnits.reduce((s, u) => s + u.minutes, 0) + (bagrut ? EXAM_QUESTION_MINUTES : 0);
    result.push({
      dayNumber: d + 1,
      dateLabel: formatDayOffset(d),
      units: dayUnits,
      bagrut,
      totalMinutes,
    });
  }

  return result;
}

export default function StudyPlan({ catalog, bagrutByTopic }: Props) {
  const catalogMap = useMemo(() => new Map(catalog.map((u) => [u.id, u])), [catalog]);
  const validIds = useMemo(() => new Set(catalog.map((u) => u.id)), [catalog]);

  const [tab, setTab] = useState<'plan' | 'teacher'>('plan');
  const [plan, setPlan] = useState<SavedPlan>(DEFAULT_PLAN);
  const [hydrated, setHydrated] = useState(false);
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
    setPlan(loadSavedPlan());
    setLessonsDone(new Set(getLessonsDone()));
    const fromUrl = parseAssignmentFromUrl(validIds);
    if (fromUrl) setActiveAssignment(fromUrl);
    setHydrated(true);

    return onProgressChange(() => {
      setLessonsDone(new Set(getLessonsDone()));
    });
  }, [validIds]);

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
    if (hasComplexSeq && plan.includeSequencesBg) {
      orderedTopics.push('sequences');
    }
    for (const t of TOPICS) {
      if (plan.topics.includes(t.id)) orderedTopics.push(t.id);
    }
    return orderedTopics.flatMap((tid) => catalog.filter((u) => u.topicId === tid));
  }, [catalog, plan.topics, hasComplexSeq, plan.includeSequencesBg]);

  const { units: scheduledUnits, trimmed } = useMemo(
    () => selectUnitsForBudget(allPlanUnits, plan.days, plan.showAllUnits),
    [allPlanUnits, plan.days, plan.showAllUnits],
  );

  const schedule = useMemo(
    () => buildSchedule(scheduledUnits, plan.days, plan.topics, bagrutByTopic),
    [scheduledUnits, plan.days, plan.topics, bagrutByTopic],
  );

  const planTotals = useMemo(() => {
    let totalItems = 0;
    let doneItems = 0;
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
  }, [schedule, plan.checked, lessonsDone]);

  // Plan handlers
  const setDaysPreset = (d: number) => {
    setPlan((p) => ({ ...p, days: d, examDate: '' }));
  };

  const setExamDate = (iso: string) => {
    const computed = daysUntilDate(iso);
    setPlan((p) => ({
      ...p,
      examDate: iso,
      days: computed ?? p.days,
    }));
  };

  const toggleTopic = (tid: TopicId) => {
    setPlan((p) => {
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
    setPlan(DEFAULT_PLAN);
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
              השלימו את היחידות לפי הסדר. ההתקדמות שלכם מתעדכנת כאן אוטומטית עם סיום כל יחידה באתר.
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
                נבחרו <strong className="num">{plan.days}</strong> ימים
              </span>
            </div>
            <div className="sp-days-row">
              <div className="sp-presets" role="group" aria-label="טווחי זמן מהירים">
                {DAY_PRESETS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className="chip"
                    aria-pressed={plan.days === d && !plan.examDate}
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
                  min={todayISO()}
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
                בחרו לפחות נושא אחד כדי לבנות לוח יומי. מומלץ לבחור 3 נושאים משני הפרקים.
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
                    onChange={(e) => setPlan((p) => ({ ...p, includeSequencesBg: e.target.checked }))}
                  />
                  <span>לשלב יחידות רקע בסדרות הנדסיות בתחילת התוכנית</span>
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
                        onClick={() => setPlan((p) => ({ ...p, showAllUnits: true }))}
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
                        onClick={() => setPlan((p) => ({ ...p, showAllUnits: false }))}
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

              {/* Day-by-day checklist */}
              <div className="sp-days-list">
                {schedule.map((day) => {
                  const totalInDay = day.units.length + (day.bagrut ? 1 : 0);
                  const doneInDay =
                    day.units.filter((u) => plan.checked[u.id] || lessonsDone.has(u.id)).length +
                    (day.bagrut && plan.checked[`bagrut:${day.bagrut.id}`] ? 1 : 0);
                  const dayComplete = totalInDay > 0 && doneInDay === totalInDay;

                  return (
                    <article key={day.dayNumber} className={`sp-day${dayComplete ? ' is-complete' : ''}`}>
                      <header className="sp-day-head">
                        <div className="sp-day-title">
                          <h3>יום <span className="num">{day.dayNumber}</span></h3>
                          <span className="sp-day-date num">{day.dateLabel}</span>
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
                })}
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
