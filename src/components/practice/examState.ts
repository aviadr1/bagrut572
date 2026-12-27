/** Rules, clock, grading and storage of the exam simulator. No React here, so it can be tested. */
import type { ExamPart, ExamQuestion as MockQuestion, MockExam } from '../../data/mock-exams';
import { EXAM_INFO } from '../../data/exam-info';
import { checkAnswer } from '../../lib/answers';

/** What the simulator runs: a mock exam of 572, or a class test. */
export type ExamQuestion = Omit<MockQuestion, 'number' | 'chapter'> & { number: number; chapter: string };
export type Exam = Omit<MockExam, 'questions'> & { questions: ExamQuestion[] };
/** How a kind of exam works. Each kind keeps its own saved exam and scores. */
export interface Rules {
  key: string; scoresKey: string;
  /** length without extra time, in milliseconds */ duration: (e: Exam) => number;
  /** how many questions are graded; null: all of them, nothing to choose */ picks: (e: Exam) => number | null;
}

export const EXAM_KEY = 'bagrut572:exam';
export const SCORES_KEY = 'bagrut572:exam-scores';
export const PICKS = 3;
const { start, end } = EXAM_INFO.winter.slot;
/** 2.5 hours, taken from the official schedule. */
export const DURATION = Date.parse(`2027-01-01T${end}Z`) - Date.parse(`2027-01-01T${start}Z`);
export const RULES: Rules = { key: EXAM_KEY, scoresKey: SCORES_KEY, duration: () => DURATION, picks: () => PICKS };
export const EXTRA = 1.25;
/** Longest gap between two ticks that still counts as exam time (a sleeping computer does not use up the exam). */
export const MAX_GAP = 90_000;

export type Phase = 'run' | 'review';
export interface ExamState {
  v: 1; examId: string; extra: boolean; phase: Phase;
  elapsed: number; paused: boolean;
  current: number;                      // question number, from 1
  picked: number[];                     // question numbers that will be graded
  answers: Record<string, string>;      // partKey -> raw text, or the option index
  self: Record<string, number>;         // partKey -> share of the points, 0 to 1
  noClock?: true;                       // the student turned the clock off: time is not counted
}
export const partKey = (q: { number: number }, i: number) => `${q.number}-${i}`;
export const newExam = (examId: string, extra: boolean): ExamState =>
  ({ v: 1, examId, extra, phase: 'run', elapsed: 0, paused: false, current: 1, picked: [], answers: {}, self: {} });
/** A new exam in which questions that need no choice are already chosen. */
export const startExam = (e: Exam, extra: boolean, rules: Rules, noClock = false): ExamState =>
  ({ ...newExam(e.id, extra), picked: rules.picks(e) === null ? e.questions.map((q) => q.number) : [], ...(noClock && { noClock }) });
export const limit = (s: Pick<ExamState, 'extra'>, duration = DURATION) => duration * (s.extra ? EXTRA : 1);
export const addTime = (elapsed: number, gap: number) => elapsed + Math.min(Math.max(gap, 0), MAX_GAP);
export function clock(ms: number): string {
  const s = Math.floor(Math.abs(ms) / 1000), two = (n: number) => String(n).padStart(2, '0');
  return `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
}

const COUNT = ['אפס', 'אחת', 'שתי', 'שלוש', 'ארבע', 'חמש', 'שש'];
/** Why question `q` cannot be added now, or null if it can. The chosen questions must leave room for one from every chapter. */
export function whyNot(questions: ExamQuestion[], picked: number[], q: number, picks = PICKS): string | null {
  if (picked.includes(q)) return null;
  if (picked.length >= picks) return `כבר נבחרו ${COUNT[picks]} שאלות. כדי להחליף, הסירו אחת מהן.`;
  const has = new Set(questions.filter((x) => x.number === q || picked.includes(x.number)).map((x) => x.chapter));
  const missing = [...new Set(questions.map((x) => x.chapter))].filter((c) => !has.has(c));
  if (missing.length <= picks - picked.length - 1) return null;
  return picks === PICKS
    ? `צריך לפחות שאלה אחת מכל פרק. השאלה השלישית חייבת להיות מפרק ${missing[0]}.`
    : `צריך לפחות שאלה אחת מכל פרק. עדיין אין שאלה מפרק ${missing.join(' ומפרק ')}.`;
}

export type Auto = 'correct' | 'near' | 'wrong' | 'empty' | 'open';
export function autoGrade(part: ExamPart, raw = ''): Auto {
  const a = part.answer;
  if (a.kind === 'open') return 'open';
  if (!raw.trim()) return 'empty';
  if (a.kind === 'choice') return Number(raw) === a.correct ? 'correct' : 'wrong';
  const { status } = checkAnswer(raw, a);
  return status === 'unparseable' ? 'wrong' : status;
}
/** Share of the points for a part; null = an open part that was not graded yet. */
export function shareOf(s: ExamState, key: string, part: ExamPart): number | null {
  const auto = autoGrade(part, s.answers[key]);
  if (auto === 'correct') return 1;
  return s.self[key] ?? (auto === 'open' ? null : 0);
}
export interface Score { total: number; ungraded: number; byQuestion: Record<number, { got: number; of: number }> }
export function score(exam: Exam, s: ExamState): Score {
  const out: Score = { total: 0, ungraded: 0, byQuestion: {} };
  let sum = 0;
  for (const q of exam.questions.filter((x) => s.picked.includes(x.number))) {
    let got = 0, of = 0;
    q.parts.forEach((p, i) => {
      const share = shareOf(s, partKey(q, i), p);
      if (share === null) out.ungraded++;
      got += p.points * (share ?? 0); of += p.points;
    });
    out.byQuestion[q.number] = { got, of };
    sum += got;
  }
  out.total = Math.min(100, Math.round(sum));
  return out;
}
/** Lessons or units to go back to, most lost points first. */
export function toReview(exam: Exam, s: ExamState): { id: string; lost: number }[] {
  const lost = new Map<string, number>();
  for (const q of exam.questions.filter((x) => s.picked.includes(x.number))) q.parts.forEach((p, i) => {
    const share = shareOf(s, partKey(q, i), p);
    if (share === null || share === 1) return;
    const id = p.review ?? q.unit ?? q.lesson;
    lost.set(id, (lost.get(id) ?? 0) + p.points * (1 - share));
  });
  return [...lost].map(([id, l]) => ({ id, lost: l })).sort((a, b) => b.lost - a.lost);
}

// ---------- storage ----------
const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const entries = <T,>(x: unknown, ok: (v: unknown) => v is T): Record<string, T> =>
  isObj(x) ? Object.fromEntries(Object.entries(x).filter((e): e is [string, T] => /^\d-\d{1,2}$/.test(e[0]) && ok(e[1]))) : {};
/** Returns null for anything that is not a usable saved exam. */
export function restore(json: string | null, exams: Exam[], rules = RULES): ExamState | null {
  let x: unknown;
  try { x = JSON.parse(json ?? 'null'); } catch { return null; }
  if (!isObj(x) || x.v !== 1) return null;
  const exam = exams.find((e) => e.id === x.examId);
  if (!exam || typeof x.elapsed !== 'number' || !(x.elapsed >= 0)) return null;
  const picked: number[] = [], picks = rules.picks(exam);
  if (picks === null) picked.push(...exam.questions.map((q) => q.number));
  else for (const q of Array.isArray(x.picked) ? x.picked : [])
    if (exam.questions.some((e) => e.number === q) && !picked.includes(q) && !whyNot(exam.questions, picked, q, picks)) picked.push(q);
  return {
    ...newExam(exam.id, x.extra === true),
    phase: x.phase === 'review' ? 'review' : 'run', elapsed: x.elapsed, paused: x.paused === true, picked,
    current: exam.questions.some((q) => q.number === x.current) ? (x.current as number) : 1,
    answers: entries(x.answers, (v): v is string => typeof v === 'string' && v.length < 500),
    self: entries(x.self, (v): v is number => typeof v === 'number' && v >= 0 && v <= 1),
    ...(x.noClock === true && { noClock: true as const }),
  };
}
export const load = (exams: Exam[], rules = RULES) => { try { return restore(localStorage.getItem(rules.key), exams, rules); } catch { return null; } };
/** False when the browser blocks storage. */
export function save(s: ExamState | null, rules = RULES): boolean {
  try { if (s) localStorage.setItem(rules.key, JSON.stringify(s)); else localStorage.removeItem(rules.key); return true; } catch { return false; }
}
export function loadScores(rules = RULES): Record<string, number> {
  try {
    const x: unknown = JSON.parse(localStorage.getItem(rules.scoresKey) ?? '{}');
    return isObj(x) ? Object.fromEntries(Object.entries(x).filter((e): e is [string, number] => typeof e[1] === 'number' && e[1] >= 0 && e[1] <= 100)) : {};
  } catch { return {}; }
}
export function saveScore(examId: string, total: number, rules = RULES) {
  try { localStorage.setItem(rules.scoresKey, JSON.stringify({ ...loadScores(rules), [examId]: total })); } catch { /* the score stays on screen */ }
}
