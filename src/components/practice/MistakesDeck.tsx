import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TOPICS, type TopicId } from '../../data/curriculum';
import type { Brief } from '../../data/types';
import type { GuidedState } from '../../lib/interactive-progress';
import { getGuidedAll, getResults, getStore, onProgressChange, statusFrom, type ExerciseResults, type Results, type Store } from '../../lib/progress';
import { topicsOf, type Course } from '../../data/courses';
import { useCourse } from '../../lib/use-course';
import { decodeIndex } from '../../lib/exercise-index';
import LazyExercise from './LazyExercise';
import './MistakesDeck.css';

const MISTAKES_KEY = 'bagrut572:mistakes:v1';
const TARGET_STREAK = 2;

export interface MistakeRecord {
  streak: number;
  lastAt: number;
  /** Parts already answered right in the current round. A round ends when every part is in. */
  round?: number[];
}
export type MistakesStore = Record<string, MistakeRecord>;

function readMistakesStore(): MistakesStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(MISTAKES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
    const out: MistakesStore = {};
    for (const [id, rec] of Object.entries(parsed)) {
      if (typeof rec === 'object' && rec !== null && !Array.isArray(rec)) {
        const r = rec as Record<string, unknown>;
        const streak = typeof r.streak === 'number' && Number.isFinite(r.streak) && r.streak >= 0 ? Math.floor(r.streak) : 0;
        const lastAt = typeof r.lastAt === 'number' && Number.isFinite(r.lastAt) ? r.lastAt : 0;
        const round = Array.isArray(r.round) ? r.round.filter((i): i is number => Number.isInteger(i) && i >= 0) : [];
        out[id] = { streak, lastAt, ...(round.length > 0 && { round }) };
      }
    }
    return out;
  } catch {
    return {};
  }
}

function writeMistakesStore(store: MistakesStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MISTAKES_KEY, JSON.stringify(store));
  } catch {
    /* storage unavailable */
  }
}

const WARMUP_SIZE = 3;

/** When each unit was last worked on: read, finished as a guided lesson, practised or tested. */
function workedUnits(exercises: Brief[], store: Store, guided: Record<string, GuidedState>): Map<string, number> {
  const out = new Map<string, number>();
  const touch = (id: string | undefined, at: number) => { if (id) out.set(id, Math.max(out.get(id) ?? 0, at)); };
  for (const seen of [store.read, store.lessons]) for (const [id, at] of Object.entries(seen)) touch(id, at);
  for (const [id, g] of Object.entries(guided)) if (g.done !== undefined) touch(id, g.done);
  for (const ex of exercises) {
    for (const r of Object.values(store.results[ex.id] ?? {})) touch(ex.unit, r.at);
    // A test is saved under its unit, or under the lesson when it covers all of it.
    for (const id of [ex.unit, ex.lesson]) if (id && store.quizzes[id]) touch(ex.unit, store.quizzes[id].at);
  }
  return out;
}

/** A few exercises on units the student has already worked on, one from each topic in turn, the latest topic first. Empty without history. */
export function pickWarmupExercises<T extends Brief>(exercises: T[], store: Store, guided: Record<string, GuidedState>): T[] {
  const worked = workedUnits(exercises, store, guided);
  const rank = (e: Brief) => (statusFrom(store.results[e.id], e.parts.length) === 'solved' ? 10 : 0) + Math.abs(e.level - 2) + (e.parts.length > 1 ? 0.5 : 0);
  const byTopic = new Map<TopicId, T[]>();
  for (const e of exercises) {
    if (e.use === 'quiz' || !e.unit || !worked.has(e.unit)) continue;
    byTopic.set(e.topic, [...(byTopic.get(e.topic) ?? []), e]);
  }
  const latest = (list: T[]) => Math.max(...list.map((e) => worked.get(e.unit!)!));
  const topics = [...byTopic.values()].sort((a, b) => latest(b) - latest(a)).map((list) => [...list].sort((a, b) => rank(a) - rank(b)));
  const picked: T[] = [];
  for (let round = 0; picked.length < WARMUP_SIZE && topics.some((l) => l[round]); round++) {
    for (const list of topics) if (list[round] && picked.length < WARMUP_SIZE) picked.push(list[round]);
  }
  return picked;
}

const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

interface QueueItem {
  exercise: Brief;
  streak: number;
  hasCurrentWrong: boolean;
  lastTouched: number;
}

/** When some part was last answered wrong, or null if there is no sign that it ever was. Several tries alone are not a mistake. */
function lastMissed(parts: ExerciseResults, rec: MistakeRecord | undefined): number | null {
  const times = Object.values(parts).flatMap((r) => (r.missed !== undefined ? [r.missed] : r.correct ? [] : [r.at]));
  // A record exists only for exercises that were already worked on in this deck.
  if (times.length === 0) return rec ? 0 : null;
  return Math.max(...times);
}

/** Closed rounds count only if nothing was missed after them, for example in the regular practice. */
const streakOf = (missed: number, rec: MistakeRecord | undefined) => (rec && rec.lastAt >= missed ? rec.streak : 0);

export function sortMistakes(exercises: Brief[], results: Results, deck: MistakesStore) {
  const open: QueueItem[] = [];
  let mastered = 0;
  const counts: Partial<Record<TopicId, number>> = {};

  for (const ex of exercises) {
    const parts = results[ex.id];
    if (!parts) continue;
    const entries = Object.values(parts);
    if (entries.length === 0) continue;

    const missed = lastMissed(parts, deck[ex.id]);
    if (missed === null) continue;

    const hasCurrentWrong = entries.some((r) => r.correct === false);
    const effectiveStreak = hasCurrentWrong ? 0 : streakOf(missed, deck[ex.id]);

    if (effectiveStreak >= TARGET_STREAK) {
      mastered++;
      continue;
    }

    const lastTouched = Math.max(
      deck[ex.id]?.lastAt ?? 0,
      ...entries.map((r) => r.at ?? 0),
    );
    open.push({ exercise: ex, streak: effectiveStreak, hasCurrentWrong, lastTouched });
    counts[ex.topic] = (counts[ex.topic] ?? 0) + 1;
  }

  // Prioritize exercises with latest wrong answer first, then streak 0 before streak 1, oldest reviewed first
  open.sort((a, b) => {
    if (a.hasCurrentWrong !== b.hasCurrentWrong) return a.hasCurrentWrong ? -1 : 1;
    if (a.streak !== b.streak) return a.streak - b.streak;
    return a.lastTouched - b.lastTouched;
  });

  return { openItems: open, masteredCount: mastered, topicCounts: counts };
}

/** The record after one answer in the deck. parts: the saved results, already with this answer. */
export function answerInDeck(rec: MistakeRecord | undefined, parts: ExerciseResults, partCount: number, partIndex: number, correct: boolean, now: number): { rec: MistakeRecord; roundDone: boolean } {
  const others = (rec?.round ?? []).filter((i) => i !== partIndex && i < partCount);
  if (!correct) return { rec: { streak: 0, lastAt: now, ...(others.length > 0 && { round: others }) }, roundDone: false };
  const streak = streakOf(lastMissed(parts, rec) ?? 0, rec);
  const round = [...others, partIndex];
  if (round.length < partCount) return { rec: { streak, lastAt: now, round }, roundDone: false };
  return { rec: { streak: Math.min(TARGET_STREAK, streak + 1), lastAt: now }, roundDone: true };
}

/** The mistakes of the chosen course. */
export default function MistakesDeck({ index }: { /** all exercises, without their content: lib/exercise-index.ts */ index: string }) {
  const course = useCourse();
  return <Deck key={course.id} course={course} index={index} />;
}

function Deck({ course, index }: { course: Course; index: string }) {
  const [EXERCISES] = useState(() => { const ids = new Set(topicsOf(course).map((t) => t.id)); return decodeIndex(index).filter((e) => ids.has(e.topic)); });
  const [ready, setReady] = useState(false);
  const [results, setResults] = useState<Results>({});
  const [deck, setDeck] = useState<MistakesStore>({});
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [attemptKey, setAttemptKey] = useState(0);
  const [passNotice, setPassNotice] = useState<{ id: string; streak: number } | null>(null);

  // Warm-up mode for students with 0 open mistakes
  const [warmupMode, setWarmupMode] = useState(false);
  const [warmupIndex, setWarmupIndex] = useState(0);
  // What a warm-up would hold now, and the one that was started. The started one must not change while it is being solved.
  const [warmupReady, setWarmupReady] = useState<Brief[]>([]);
  const [warmupExercises, setWarmupExercises] = useState<Brief[]>([]);

  useEffect(() => {
    const sync = () => {
      setResults(getResults());
      setDeck(readMistakesStore());
      setWarmupReady(pickWarmupExercises(EXERCISES, getStore(), getGuidedAll()));
      setReady(true);
    };
    sync();
    return onProgressChange(sync);
  }, []);

  const { openItems, masteredCount, topicCounts } = useMemo(() => sortMistakes(EXERCISES, results, deck), [results, deck]);

  const filteredItems = useMemo(
    () => (topicFilter === 'all' ? openItems : openItems.filter((item) => item.exercise.topic === topicFilter)),
    [openItems, topicFilter],
  );

  // Keep activeId valid when list or filter changes, unless we are showing a "just closed" notice for it
  useEffect(() => {
    if (!ready) return;
    if (passNotice && passNotice.id === activeId && passNotice.streak >= TARGET_STREAK) return;
    if (filteredItems.length === 0) {
      if (!passNotice) {
        if (topicFilter !== 'all' && openItems.length > 0) {
          setTopicFilter('all');
        } else {
          setActiveId(null);
        }
      }
      return;
    }
    if (!activeId || !filteredItems.some((i) => i.exercise.id === activeId)) {
      setActiveId(filteredItems[0].exercise.id);
      setPassNotice(null);
    }
  }, [ready, filteredItems, openItems.length, topicFilter, activeId, passNotice]);

  const currentItem = useMemo(() => {
    if (!activeId) return filteredItems[0] ?? null;
    const found = filteredItems.find((i) => i.exercise.id === activeId);
    if (found) return found;
    // If just closed, keep rendering the exercise until user clicks next
    if (passNotice && passNotice.id === activeId) {
      const ex = EXERCISES.find((e) => e.id === activeId);
      if (ex) return { exercise: ex, streak: passNotice.streak, hasCurrentWrong: false, lastTouched: Date.now() };
    }
    return filteredItems[0] ?? null;
  }, [activeId, filteredItems, passNotice]);

  const passed = useRef(passNotice);
  passed.current = passNotice;
  const handleResult = useCallback((exerciseId: string, partIndex: number, correct: boolean) => {
    const ex = EXERCISES.find((e) => e.id === exerciseId);
    if (!ex) return;
    // The next round starts on a clean card. Sending the same right answer again is not a second solution.
    if (correct && passed.current?.id === exerciseId) return;

    const store = readMistakesStore();
    const { rec, roundDone } = answerInDeck(store[exerciseId], getResults()[exerciseId] ?? {}, ex.parts.length, partIndex, correct, Date.now());
    store[exerciseId] = rec;
    writeMistakesStore(store);
    setDeck({ ...store });
    setPassNotice(roundDone ? { id: exerciseId, streak: rec.streak } : null);
  }, []);

  const goNext = useCallback(() => {
    setPassNotice(null);
    setAttemptKey((k) => k + 1);
    if (filteredItems.length === 0) {
      setActiveId(null);
      return;
    }
    if (!currentItem) {
      setActiveId(filteredItems[0].exercise.id);
      return;
    }
    const idx = filteredItems.findIndex((i) => i.exercise.id === currentItem.exercise.id);
    if (idx === -1) {
      setActiveId(filteredItems[0].exercise.id);
    } else if (filteredItems.length === 1) {
      setActiveId(filteredItems[0].exercise.id);
    } else {
      setActiveId(filteredItems[(idx + 1) % filteredItems.length].exercise.id);
    }
  }, [filteredItems, currentItem]);

  const handleTopicChange = (next: TopicId | 'all') => {
    setTopicFilter(next);
    setPassNotice(null);
    setActiveId(null);
    setAttemptKey((k) => k + 1);
  };

  if (!ready) {
    return <p className="muted">טוענים את רשימת הטעויות...</p>;
  }

  const activeTopics = TOPICS.filter((t) => (topicCounts[t.id] ?? 0) > 0);
  const roundParts = currentItem ? (deck[currentItem.exercise.id]?.round ?? []) : [];
  const currentPos = currentItem ? Math.max(1, filteredItems.findIndex((i) => i.exercise.id === currentItem.exercise.id) + 1) : 0;

  return (
    <section aria-label="תור חזרה על טעויות">
      <div className="mistakes-summary">
        <div className="mistakes-stat mistakes-stat-open">
          <span className="mistakes-stat-num">{openItems.length}</span>
          <span className="mistakes-stat-label">טעויות פתוחות לחזרה</span>
        </div>
        <div className="mistakes-stat mistakes-stat-done">
          <span className="mistakes-stat-num">{masteredCount}</span>
          <span className="mistakes-stat-label">טעויות שנסגרו</span>
        </div>
      </div>

      {activeTopics.length > 0 && !warmupMode && (
        <div className="filters" role="group" aria-label="סינון לפי נושא">
          <span>נושא:</span>
          <button
            type="button"
            className="chip"
            aria-pressed={topicFilter === 'all'}
            onClick={() => handleTopicChange('all')}
          >
            הכול ({openItems.length})
          </button>
          {activeTopics.map((t) => (
            <button
              key={t.id}
              type="button"
              className="chip"
              aria-pressed={topicFilter === t.id}
              onClick={() => handleTopicChange(t.id)}
            >
              {t.title} ({topicCounts[t.id]})
            </button>
          ))}
        </div>
      )}

      {warmupMode ? (
        <div>
          <div className="mistakes-warmup-head">
            <div>
              <strong>חימום קצר</strong>
              <span className="muted"> · תרגיל {warmupIndex + 1} מתוך {warmupExercises.length}</span>
            </div>
            <button type="button" className="btn btn-quiet" onClick={() => setWarmupMode(false)}>
              חזרה לעמוד הטעויות
            </button>
          </div>

          {warmupExercises[warmupIndex] && (
            <>
              <LazyExercise
                key={`warmup-${warmupExercises[warmupIndex].id}-${warmupIndex}`}
                brief={warmupExercises[warmupIndex]}
              />
              <div className="mistakes-controls">
                <a
                  className="btn btn-quiet"
                  href={`/lessons/${warmupExercises[warmupIndex].unit ?? warmupExercises[warmupIndex].lesson}/`}
                >
                  לחזרה על החומר ביחידה
                </a>
                <div className="mistakes-controls-group">
                  {warmupIndex + 1 < warmupExercises.length ? (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setWarmupIndex((i) => i + 1)}
                    >
                      לתרגיל הבא
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        setWarmupMode(false);
                        setWarmupIndex(0);
                      }}
                    >
                      סיום החימום
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      ) : currentItem ? (
        <div>
          <div className="mistakes-deck-bar">
            <div className="mistakes-meta">
              <span className="mistakes-pos">
                {passNotice && passNotice.streak >= TARGET_STREAK
                  ? 'תרגיל שנסגר'
                  : `תרגיל ${currentPos} מתוך ${filteredItems.length}`}
              </span>
              {TOPIC_MAP[currentItem.exercise.topic] && (
                <span className="chip">{TOPIC_MAP[currentItem.exercise.topic].title}</span>
              )}
            </div>

            <div
              className={`mistakes-mastery${
                currentItem.streak >= TARGET_STREAK
                  ? ' is-closed'
                  : currentItem.streak === 1
                    ? ' is-one'
                    : ''
              }`}
              role="status"
              aria-live="polite"
            >
              <span className="mistakes-dots" aria-hidden="true">
                <span className={`mistakes-dot${currentItem.streak >= 1 ? ' is-filled' : ''}`} />
                <span className={`mistakes-dot${currentItem.streak >= 2 ? ' is-filled' : ''}`} />
              </span>
              <span>
                {currentItem.streak >= TARGET_STREAK
                  ? 'נסגר!'
                  : currentItem.streak === 1
                    ? 'נשאר עוד פתרון נכון אחד כדי לסגור את הטעות'
                    : 'נדרשים 2 פתרונות נכונים ברצף כדי לסגור את הטעות'}
              </span>
            </div>
          </div>

          {passNotice && passNotice.id === currentItem.exercise.id && (
            <div
              className={`mistakes-banner${passNotice.streak < TARGET_STREAK ? ' is-progress' : ''}`}
              role="status"
              aria-live="polite"
            >
              {passNotice.streak >= TARGET_STREAK
                ? 'נסגר! פתרתם פעמיים ברצף והטעות הועברה לרשימת הטעויות שנסגרו.'
                : 'יפה. נשאר עוד פתרון נכון אחד כדי לסגור את הטעות.'}
            </div>
          )}

          <LazyExercise
            key={`${currentItem.exercise.id}-${attemptKey}`}
            brief={currentItem.exercise}
            above={(e, letters) => {
              const left = roundParts.length > 0 ? e.parts.flatMap((p, i) => (roundParts.includes(i) ? [] : [p.label ?? letters[i] ?? String(i + 1)])) : [];
              return left.length > 0 && (
                <p className="mistakes-round muted" role="status">
                  כדי להשלים את הפתרון הזה פתרו שוב גם את {left.length === 1 ? 'סעיף' : 'הסעיפים'} {left.join(', ')}.
                </p>
              );
            }}
            onResult={handleResult}
          />

          <div className="mistakes-controls">
            <a
              className="btn btn-quiet"
              href={`/lessons/${currentItem.exercise.unit ?? currentItem.exercise.lesson}/`}
            >
              לחזרה על החומר ביחידה
            </a>

            <div className="mistakes-controls-group">
              {passNotice && passNotice.id === currentItem.exercise.id ? (
                <button type="button" className="btn btn-primary" onClick={goNext}>
                  {filteredItems.length === 1 && passNotice.streak < TARGET_STREAK
                    ? 'ניסיון שני לסגירת הטעות'
                    : 'לתרגיל הבא'}
                </button>
              ) : (
                <button type="button" className="btn" onClick={goNext}>
                  דלג להבא
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="card mistakes-empty">
          {masteredCount > 0 ? (
            <>
              <h2>אין כרגע טעויות פתוחות</h2>
              <p>
                סגרתם את כל {masteredCount} הטעויות שהצטברו עד עכשיו. המשיכו לתרגל, ואם תופיע טעות חדשה היא תיכנס לכאן אוטומטית.
              </p>
            </>
          ) : (
            <>
              <h2>עוד אין טעויות ברשימה</h2>
              <p>
                כל תרגיל שטועים בו בזמן התרגול נשמר כאן אוטומטית. כדי לסגור טעות צריך לפתור את התרגיל נכון פעמיים ברצף.
              </p>
              <p>
                {warmupReady.length > 0
                  ? 'אפשר לעשות חימום קצר על יחידות שכבר למדתם.'
                  : 'קודם לומדים, אחר כך מתרגלים. בחרו נושא והתחילו מההסבר של היחידה הראשונה.'}
              </p>
            </>
          )}
          <div className="mistakes-empty-actions">
            {warmupReady.length > 0 ? (
              <>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setWarmupExercises(warmupReady);
                    setWarmupIndex(0);
                    setWarmupMode(true);
                  }}
                >
                  חימום קצר ({warmupReady.length === 1 ? 'תרגיל אחד' : `${warmupReady.length} תרגילים`})
                </button>
                <a className="btn" href="/practice/">למאגר התרגול</a>
                <a className="btn" href="/triage/">לאבחון מהיר</a>
              </>
            ) : (
              <a className="btn btn-primary" href="/topics/">בחירת נושא ללמידה</a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
