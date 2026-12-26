import { useCallback, useEffect, useMemo, useState } from 'react';
import { EXERCISES } from '../../data/exercises';
import { TOPICS, type TopicId } from '../../data/curriculum';
import type { Exercise } from '../../data/types';
import { getResults, onProgressChange, type Results } from '../../lib/progress';
import ExerciseCard from './ExerciseCard';
import './MistakesDeck.css';

const MISTAKES_KEY = 'bagrut572:mistakes:v1';
const TARGET_STREAK = 2;

interface MistakeRecord {
  streak: number;
  lastAt: number;
}
type MistakesStore = Record<string, MistakeRecord>;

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
        out[id] = { streak, lastAt };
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

const WARMUP_TOPICS: TopicId[] = ['sequences', 'complex', 'exp-log'];

function pickWarmupExercises(): Exercise[] {
  const picked: Exercise[] = [];
  for (const topic of WARMUP_TOPICS) {
    const candidates = EXERCISES.filter((e) => e.topic === topic && e.use !== 'quiz');
    const chosen =
      candidates.find((e) => e.level === 2 && e.parts.length === 1) ??
      candidates.find((e) => e.level === 2) ??
      candidates[0];
    if (chosen) picked.push(chosen);
  }
  return picked;
}

const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

interface QueueItem {
  exercise: Exercise;
  streak: number;
  hasCurrentWrong: boolean;
  lastTouched: number;
}

export default function MistakesDeck() {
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
  const warmupExercises = useMemo(() => pickWarmupExercises(), []);

  useEffect(() => {
    const sync = () => {
      setResults(getResults());
      setDeck(readMistakesStore());
      setReady(true);
    };
    sync();
    return onProgressChange(sync);
  }, []);

  const { openItems, masteredCount, topicCounts } = useMemo(() => {
    const open: QueueItem[] = [];
    let mastered = 0;
    const counts: Partial<Record<TopicId, number>> = {};

    for (const ex of EXERCISES) {
      const parts = results[ex.id];
      if (!parts) continue;
      const entries = Object.values(parts);
      if (entries.length === 0) continue;

      const hasCurrentWrong = entries.some((r) => r.correct === false);
      const everMissed = hasCurrentWrong || entries.some((r) => r.tries > 1);
      if (!everMissed) continue;

      const savedStreak = deck[ex.id]?.streak ?? 0;
      const effectiveStreak = hasCurrentWrong ? 0 : savedStreak;

      if (!hasCurrentWrong && effectiveStreak >= TARGET_STREAK) {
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
  }, [results, deck]);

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

  const handleResult = useCallback((exerciseId: string, _partIndex: number, correct: boolean) => {
    const ex = EXERCISES.find((e) => e.id === exerciseId);
    if (!ex) return;

    const latestResults = getResults();
    const parts = latestResults[exerciseId] ?? {};
    const store = readMistakesStore();
    const prevStreak = store[exerciseId]?.streak ?? 0;

    if (!correct) {
      store[exerciseId] = { streak: 0, lastAt: Date.now() };
      writeMistakesStore(store);
      setDeck({ ...store });
      setPassNotice(null);
      return;
    }

    // Only advance streak once all parts of this exercise are currently solved
    const allSolved = ex.parts.every((_, idx) => parts[idx]?.correct === true);
    if (!allSolved) return;

    const nextStreak = Math.min(TARGET_STREAK, prevStreak + 1);
    store[exerciseId] = { streak: nextStreak, lastAt: Date.now() };
    writeMistakesStore(store);
    setDeck({ ...store });
    setPassNotice({ id: exerciseId, streak: nextStreak });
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
              <strong>חימום 3 תרגילי מפתח</strong>
              <span className="muted"> · תרגיל {warmupIndex + 1} מתוך {warmupExercises.length}</span>
            </div>
            <button type="button" className="btn btn-quiet" onClick={() => setWarmupMode(false)}>
              חזרה לעמוד הטעויות
            </button>
          </div>

          {warmupExercises[warmupIndex] && (
            <>
              <ExerciseCard
                key={`warmup-${warmupExercises[warmupIndex].id}-${warmupIndex}`}
                exercise={warmupExercises[warmupIndex]}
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

          <ExerciseCard
            key={`${currentItem.exercise.id}-${attemptKey}`}
            exercise={currentItem.exercise}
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
                אפשר להתחיל לתרגל עכשיו, או לעשות חימום קצר של 3 תרגילי מפתח מסדרות, מרוכבים ופונקציות מעריכיות ולוגריתמיות.
              </p>
            </>
          )}
          <div className="mistakes-empty-actions">
            {warmupExercises.length > 0 && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setWarmupIndex(0);
                  setWarmupMode(true);
                }}
              >
                חימום 3 תרגילי מפתח
              </button>
            )}
            <a className="btn" href="/practice/">למאגר התרגול</a>
            <a className="btn" href="/triage/">לאבחון מהיר</a>
          </div>
        </div>
      )}
    </section>
  );
}
