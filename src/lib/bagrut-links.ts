import { ALL_LESSONS, type TopicId } from '../data/curriculum.ts';
import { EXAM_MAP, type ExamQuestion, type ExamSitting } from '../data/exam-map.ts';
import { REAL_QUESTIONS, type ExamPart } from '../data/exam-questions.ts';
import { GUYAI_SITTINGS, MELUMAD_SITTINGS } from '../data/melumad.ts';
import { OVAD_SITTING_PLAYLISTS, ovadSolutionFor } from '../data/ovad-bagrut.ts';
import { resourceById } from '../data/resources.ts';
import { keyed } from '../data/exam-catalog/base.ts';
import { guidanceSchema, fallbackSchema } from '../data/exam-catalog/schemas.ts';
import { SITTINGS } from '../data/exam-catalog/papers.ts';
import guidance from '../data/exam-catalog/guidance.json' with { type: 'json' };
import fallback from '../data/exam-catalog/fallback.json' with { type: 'json' };

export interface BagrutLink {
  /** Stable id like "572-2026-8-q3". */
  id: string;
  exam: string;
  year: number;
  season: 'winter' | 'summer';
  moed: string;
  /** Human label like "קיץ 2026, מועד ב". */
  sittingLabel: string;
  /** Question number in the paper (1..5). */
  n: number;
  topic: TopicId;
  /** Extra topics that also teach core parts of this question (e.g. space for 3D solids, sequences for complex-sequences). */
  topics: TopicId[];
  skills: string[];
  /** One line on what the question asks for, in our own words. */
  asks: string;
  /** Each part: labels, technique and the units that teach it. Written after reading the paper. */
  parts: ExamPart[];
  /** Has a part outside the 2027 focus or outside the current syllabus. */
  outside: boolean;
  /** Page of the question in the PDF. */
  page: number;
  /** Official Ministry exam PDF, opened at the page of the question. */
  examUrl: string;
  /** Worked solution of the whole paper (open to all). */
  solutionUrl: string;
  solutionLabel: string;
  /** Official answers PDF, at the right page. Final answers only, without the way. */
  answersUrl?: string;
  /** True when solutionUrl points to a worked solution of this sitting. */
  hasDirectSolution: boolean;
  /** Optional extra detailed solution (e.g. blog walkthrough). */
  extraSolution?: { url: string; label: string };
  /** Direct YouTube video (or sitting playlist) by Ovad Lev Ari. */
  ovadVideo?: { url: string; label: string; isPlaylist: boolean };
  /** Matching lesson ids (e.g. "analytic/02-parabola"). */
  lessons: string[];
  /** Matching unit ids (e.g. "analytic/02-parabola/03-tangent-at-point"). */
  units: string[];
  /** General tools that help with the question: formulas and method, not its solution. */
  steps: string[];
}

const SEASON_HE = { winter: 'חורף', summer: 'קיץ' } as const;

export function sittingLabel(s: Pick<ExamSitting, 'year' | 'season' | 'moed'>): string {
  const season = SEASON_HE[s.season];
  const moed = s.moed && s.moed !== season ? s.moed.replace(/^חורף,\s*/, '') : '';
  return `${season} ${s.year}${moed ? `, ${moed}` : ''}`;
}

/** Worked solution of a sitting. The Ministry's files hold final answers only, so they are given separately, as answersUrl. */
function findSolution(s: ExamSitting): { url: string; label: string; direct: boolean } {
  const url = MELUMAD_SITTINGS[s.id];
  if (url) return { url, label: 'פתרון מלא (מלומד, פתוח לכולם)', direct: true };
  return {
    url: resourceById('exam-archive', 'solution').url,
    label: 'פתרונות בגרות (לומדים מתמטיקה)',
    direct: false,
  };
}

const RULES = keyed(guidanceSchema.array().parse(guidance), 'guidance');
const defaults = fallbackSchema.parse(fallback);
const FALLBACK_UNIT = new Map(defaults.units.map(r => [r.topic, r.unit]));
const WHOLE_TOPIC = new Map(defaults.wholeTopics.map(r => [r.unit, r.topic]));

const lessonOf = (unitId: string) => unitId.split('/').slice(0, 2).join('/');
const topicOfUnit = (unitId: string) => unitId.split('/')[0] as TopicId;

const REAL = new Map(REAL_QUESTIONS.map((q) => [q.id, q]));

/** Units come from the per-part record in exam-questions.ts, and they also choose the tools: a rule counts when one of its units is used. */
function mapQuestion(s: ExamSitting, q: ExamQuestion): BagrutLink {
  const real = REAL.get(`${s.id}-${q.n}`);
  if (!real) throw new Error(`No record in exam-questions.ts for ${s.id} question ${q.n}`);
  const units = [...new Set(real.parts.flatMap((p) => p.units))];
  if (!units.length) {
    const fallbackId = FALLBACK_UNIT.get(q.topic);
    if (!fallbackId) throw new Error('Missing fallback for ' + q.topic);
    units.push(fallbackId);
  }
  const steps = RULES.filter((rule) => rule.units.some((u) => units.includes(u))).map((rule) => rule.step);
  if (!steps.length) steps.push(defaults.step);

  const lessons = [...new Set(units.map(lessonOf))].filter((l) => ALL_LESSONS.includes(l));
  const topics = [...new Set<TopicId>([q.topic, ...units.map(topicOfUnit)])];
  const sol = findSolution(s);
  const meta = SITTINGS.find(p => p.id === s.id)?.questions.find(part => part.n === q.n);
  let extraSolution: { url: string; label: string } | undefined;
  if (meta?.extraId && meta.extraLabel) {
    extraSolution = { url: resourceById(meta.extraId, 'solution').url, label: meta.extraLabel };
  }
  const guyai = GUYAI_SITTINGS[s.id];
  if (guyai) extraSolution = { url: `${guyai}#q${q.n}`, label: 'פתרון השאלה (GuyAI, פתוח לכולם)' };

  const id = s.id + '-q' + q.n;
  return {
    id,
    exam: s.exam,
    year: s.year,
    season: s.season,
    moed: s.moed,
    sittingLabel: sittingLabel(s),
    n: q.n,
    topic: q.topic,
    topics,
    skills: q.skills,
    asks: real.asks,
    parts: real.parts,
    outside: real.outside,
    page: real.page,
    examUrl: real.paper,
    solutionUrl: sol.url,
    solutionLabel: sol.label,
    answersUrl: real.answers,
    hasDirectSolution: sol.direct,
    extraSolution,
    ovadVideo: ovadSolutionFor(id),
    lessons,
    units,
    steps,
  };
}

/** All Bagrut questions from EXAM_MAP, newest first (572 before 582 within the same sitting). */
export const BAGRUT_LINKS: BagrutLink[] = EXAM_MAP
  .flatMap((s) => s.questions.map((q) => mapQuestion(s, q)))
  .sort((a, b) => (b.year - a.year) || (Number(b.season === 'summer') - Number(a.season === 'summer')) || (a.exam === '572' ? -1 : 1) - (b.exam === '572' ? -1 : 1));

/** Questions with a part outside the 2027 focus go last. */
const focusFirst = (list: BagrutLink[]) => [...list.filter((q) => !q.outside), ...list.filter((q) => q.outside)];
/** Questions whose main topic this is. Sequences, space and growth are never the main topic of a 572 question. */
export const bagrutForTopic = (topicId: TopicId) => focusFirst(BAGRUT_LINKS.filter((q) => q.topic === topicId));
/** Questions on another topic with a part that this topic teaches. */
export const bagrutUsingTopic = (topicId: TopicId) => focusFirst(BAGRUT_LINKS.filter((q) => q.topic !== topicId && q.topics.includes(topicId)));
export const bagrutForLesson = (lessonId: string) => focusFirst(BAGRUT_LINKS.filter((q) => q.lessons.includes(lessonId)));

/** How many of the mapped questions have a part that the lesson teaches. */
export const askedAbout = (lessonId: string) => REAL_QUESTIONS.filter((q) => q.parts.some((p) => p.units.some((u) => lessonOf(u) === lessonId))).length;

/** Sittings from this year on count twice when units are ranked: the exam of today is closer to them. */
const RECENT_FROM = 2024;
export const yearWeight = (year: number) => (year >= RECENT_FROM ? 2 : 1);
/** How much the mapped exams use a unit: the weights of the questions with a part that it teaches. */
export const examWeight = (unitId: string) =>
  REAL_QUESTIONS.reduce((s, q) => s + (q.parts.some((p) => p.units.includes(unitId)) ? yearWeight(q.year) : 0), 0);

/** Units about whole questions of the topic rather than one technique. */
/** Questions with a part that uses the unit. The closing "combined" unit of a lesson also gets questions that need two or more of its units. */
export function bagrutForUnit(unitId: string): BagrutLink[] {
  const topic = WHOLE_TOPIC.get(unitId);
  if (topic) return focusFirst(BAGRUT_LINKS.filter((q) => q.topic === topic));
  const direct = focusFirst(BAGRUT_LINKS.filter((q) => q.units.includes(unitId)));
  if (direct.length > 1 || !/combined|exam-/.test(unitId)) return direct;
  const whole = BAGRUT_LINKS.filter((q) => !direct.includes(q) && q.units.filter((u) => lessonOf(u) === lessonOf(unitId)).length > 1);
  return [...direct, ...focusFirst(whole)];
}
export const solutionForSitting = (s: ExamSitting) => findSolution(s);
export const ovadPlaylistForSitting = (s: ExamSitting) => OVAD_SITTING_PLAYLISTS[s.id];
