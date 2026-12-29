import { shareUrl as shareMessage } from '../../lib/site-links';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { topicsOf, type Course } from '../../data/courses';
import { TOPICS as ALL_READY, type TopicId } from '../../data/curriculum';
import { currentCourse, useCourse } from '../../lib/use-course';
import type { TriageItem } from '../../data/triage';
import { loadTriage } from '../../data/triage-load';
import MathText from '../MathText';
import './TriageDrill.css';

type Mode = 'sprint' | 'challenge';
type Phase = 'setup' | 'playing' | 'done';
type TopicFilter = 'all' | TopicId;

interface Attempt {
  item: TriageItem;
  chosen: number;
  correct: boolean;
}

interface BestRecord {
  sprintScore: number;
  bestStreak: number;
  challengeBest: { score: number; total: number; time: number } | null;
}

interface FriendChallenge {
  seed: string;
  topic: TopicFilter;
  beat: number;
  time: number;
}

const STORAGE_KEY = 'bagrut572:triage:v1';
const SPRINT_SECONDS = 60;
const CHALLENGE_SIZE = 10;

const TOPIC_MAP = Object.fromEntries(ALL_READY.map((t) => [t.id, t])) as Record<TopicId, (typeof ALL_READY)[number]>;
const VALID_TOPICS = new Set<string>(ALL_READY.map((t) => t.id));

function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(arr: T[], seed: string): T[] {
  const out = [...arr];
  const rand = mulberry32(hashSeed(seed));
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

function makeSeed(): string {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function readBest(): BestRecord {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { sprintScore: 0, bestStreak: 0, challengeBest: null };
    const parsed = JSON.parse(raw) as Partial<BestRecord>;
    return {
      sprintScore: typeof parsed.sprintScore === 'number' ? parsed.sprintScore : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      challengeBest:
        parsed.challengeBest &&
        typeof parsed.challengeBest.score === 'number' &&
        typeof parsed.challengeBest.total === 'number' &&
        typeof parsed.challengeBest.time === 'number'
          ? parsed.challengeBest
          : null,
    };
  } catch {
    return { sprintScore: 0, bestStreak: 0, challengeBest: null };
  }
}

function writeBest(next: BestRecord): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors in private mode
  }
}

/** Questions of the chosen course. */
export default function TriageDrill() {
  const course = useCourse();
  const [items, setItems] = useState<{ of: string; list: TriageItem[] } | null>(null), [failed, setFailed] = useState(false);
  useEffect(() => {
    // The first render can still be for the default course.
    if (course.id !== currentCourse()) return;
    loadTriage(topicsOf(course).map((t) => t.id)).then((list) => setItems({ of: course.id, list }), () => setFailed(true));
  }, [course.id]);
  if (failed) return <p className="card">השאלות לא נטענו. בדקו את החיבור לאינטרנט. <button type="button" className="btn" onClick={() => location.reload()}>לנסות שוב</button></p>;
  if (items?.of !== course.id) return <p className="muted" role="status" style={{ minHeight: '20rem' }}>טוענים את השאלות...</p>;
  return <Drill key={course.id} course={course} all={items.list} />;
}

function Drill({ course, all }: { course: Course; all: TriageItem[] }) {
  const [{ TOPICS, TRIAGE_ITEMS }] = useState(() => {
    const mine = topicsOf(course), items = all.filter((i) => mine.some((t) => t.id === i.topic));
    return { TOPICS: mine.filter((t) => items.some((i) => i.topic === t.id)), TRIAGE_ITEMS: items };
  });
  const poolFor = (topic: TopicFilter) => (topic === 'all' ? TRIAGE_ITEMS : TRIAGE_ITEMS.filter((item) => item.topic === topic));
  const [mode, setMode] = useState<Mode>('sprint');
  const [topic, setTopic] = useState<TopicFilter>('all');
  const [phase, setPhase] = useState<Phase>('setup');
  const [seed, setSeed] = useState<string>(() => makeSeed());
  const [friend, setFriend] = useState<FriendChallenge | null>(null);

  const [queue, setQueue] = useState<TriageItem[]>([]);
  const [index, setIndex] = useState(0);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);

  const [remainingMs, setRemainingMs] = useState(SPRINT_SECONDS * 1000);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [best, setBest] = useState<BestRecord>({ sprintScore: 0, bestStreak: 0, challengeBest: null });
  const [copied, setCopied] = useState(false);

  const startTimeRef = useRef<number>(0);
  const autoAdvanceRef = useRef<number | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  // Load personal best & URL challenge params on mount
  useEffect(() => {
    setBest(readBest());
    try {
      const params = new URLSearchParams(window.location.search);
      const urlSeed = params.get('seed')?.trim();
      const urlTopic = params.get('topic')?.trim();
      const beatRaw = params.get('beat');
      const timeRaw = params.get('time');

      const resolvedTopic: TopicFilter = urlTopic && VALID_TOPICS.has(urlTopic) ? (urlTopic as TopicId) : 'all';
      if (urlTopic && VALID_TOPICS.has(urlTopic)) setTopic(resolvedTopic);

      if (urlSeed) {
        setSeed(urlSeed);
        setMode('challenge');
        const beat = beatRaw !== null ? Number(beatRaw) : NaN;
        const time = timeRaw !== null ? Number(timeRaw) : NaN;
        if (Number.isFinite(beat) && beat >= 0 && Number.isFinite(time) && time >= 0) {
          setFriend({ seed: urlSeed, topic: resolvedTopic, beat: Math.round(beat), time: Math.round(time) });
        }
      }
    } catch {
      // ignore invalid URL
    }
  }, []);

  const pool = useMemo(() => poolFor(topic), [topic]);
  const challengeCount = Math.min(CHALLENGE_SIZE, pool.length);

  const clearAutoAdvance = () => {
    if (autoAdvanceRef.current !== null) {
      window.clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
  };

  const finishRound = useCallback(
    (finalAttempts: Attempt[], finalMaxStreak: number, finalElapsedSec: number, activeMode: Mode) => {
      clearAutoAdvance();
      setPhase('done');
      setElapsedSec(finalElapsedSec);

      const score = finalAttempts.filter((a) => a.correct).length;
      const total = finalAttempts.length;
      setBest((prev) => {
        const next: BestRecord = {
          sprintScore: activeMode === 'sprint' ? Math.max(prev.sprintScore, score) : prev.sprintScore,
          bestStreak: Math.max(prev.bestStreak, finalMaxStreak),
          challengeBest: prev.challengeBest,
        };
        if (activeMode === 'challenge' && total > 0) {
          const cur = prev.challengeBest;
          const better =
            !cur ||
            score / total > cur.score / cur.total ||
            (score / total === cur.score / cur.total && finalElapsedSec < cur.time);
          if (better) next.challengeBest = { score, total, time: finalElapsedSec };
        }
        writeBest(next);
        return next;
      });
    },
    [],
  );

  // Timer tick during active play
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      const elapsedMs = Date.now() - startTimeRef.current;
      const sec = Math.max(0, Math.round(elapsedMs / 1000));
      setElapsedSec(sec);
      if (mode === 'sprint') {
        const left = Math.max(0, SPRINT_SECONDS * 1000 - elapsedMs);
        setRemainingMs(left);
        if (left <= 0) {
          window.clearInterval(id);
          finishRound(attemptsRef.current, maxStreakRef.current, SPRINT_SECONDS, 'sprint');
        }
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, mode, finishRound]);

  const attemptsRef = useRef<Attempt[]>([]);
  const maxStreakRef = useRef<number>(0);
  attemptsRef.current = attempts;
  maxStreakRef.current = maxStreak;

  useEffect(() => () => clearAutoAdvance(), []);

  const startRound = (overrideMode?: Mode, overrideSeed?: string) => {
    clearAutoAdvance();
    const activeMode = overrideMode ?? mode;
    const activePool = poolFor(topic);
    if (activePool.length === 0) return;

    const activeSeed = overrideSeed ?? (activeMode === 'challenge' ? seed : makeSeed());
    if (activeMode === 'challenge' && !overrideSeed) setSeed(activeSeed);

    const shuffled = deterministicShuffle(activePool, activeSeed);
    const items = activeMode === 'challenge' ? shuffled.slice(0, Math.min(CHALLENGE_SIZE, shuffled.length)) : shuffled;

    setMode(activeMode);
    setQueue(items);
    setIndex(0);
    setAttempts([]);
    setPicked(null);
    setStreak(0);
    setMaxStreak(0);
    setRemainingMs(SPRINT_SECONDS * 1000);
    setElapsedSec(0);
    setCopied(false);
    startTimeRef.current = Date.now();
    setPhase('playing');
  };

  const advance = useCallback(() => {
    clearAutoAdvance();
    if (phase !== 'playing') return;

    if (mode === 'challenge' && index + 1 >= queue.length) {
      const sec = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      finishRound(attemptsRef.current, maxStreakRef.current, sec, 'challenge');
      return;
    }

    if (mode === 'sprint' && index + 1 >= queue.length) {
      // Refill shuffled deck seamlessly if student clears the whole pool within 60s
      const refill = deterministicShuffle(poolFor(topic), `${seed}-${attemptsRef.current.length}`);
      setQueue((q) => [...q, ...refill]);
    }
    setIndex((i) => i + 1);
    setPicked(null);
  }, [phase, mode, index, queue.length, topic, seed, finishRound]);

  const choose = useCallback(
    (choice: number) => {
      if (phase !== 'playing' || picked !== null) return;
      const current = queue[index];
      if (!current) return;

      const isCorrect = choice === current.correct;
      const nextStreak = isCorrect ? streak + 1 : 0;
      const nextMax = Math.max(maxStreak, nextStreak);
      const nextAttempts = [...attempts, { item: current, chosen: choice, correct: isCorrect }];

      setPicked(choice);
      setStreak(nextStreak);
      setMaxStreak(nextMax);
      setAttempts(nextAttempts);
      attemptsRef.current = nextAttempts;
      maxStreakRef.current = nextMax;

      if (isCorrect) {
        autoAdvanceRef.current = window.setTimeout(() => {
          advance();
        }, 700);
      } else {
        requestAnimationFrame(() => nextBtnRef.current?.focus({ preventScroll: true }));
      }
    },
    [phase, picked, queue, index, streak, maxStreak, attempts, advance],
  );

  // Keyboard shortcuts: 1-4 to pick, Enter/Space to advance
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (picked === null && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        choose(Number(e.key) - 1);
      } else if (picked !== null && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, picked, choose, advance]);

  const currentItem = queue[index];
  const score = attempts.filter((a) => a.correct).length;
  const totalAnswered = attempts.length;
  const accuracy = totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;
  const missed = attempts.filter((a) => !a.correct);

  // Build shareable challenge URL
  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const url = new URL('/triage/', window.location.origin);
    url.searchParams.set('course', course.id);
    url.searchParams.set('seed', seed);
    if (topic !== 'all') url.searchParams.set('topic', topic);
    if (mode === 'challenge') {
      url.searchParams.set('beat', String(score));
      url.searchParams.set('time', String(elapsedSec));
    }
    return url.toString();
  }, [seed, topic, mode, score, elapsedSec]);

  const whatsappHref = useMemo(() => {
    const topicLabel = topic === 'all' ? `כל הנושאים, ${course.name}` : TOPIC_MAP[topic].title;
    const totalLabel = mode === 'challenge' ? `${score}/${totalAnswered}` : `${score} תשובות נכונות ב 60 שניות`;
    const text =
      mode === 'challenge'
        ? `עשיתי ${totalLabel} ב ${elapsedSec} שניות באתגר זיהוי טכניקה (${topicLabel}). נראה אתכם עוקפים אותי על אותן שאלות בדיוק:\n${shareUrl}`
        : `הגעתי ל ${totalLabel} בזיהוי טכניקה (${topicLabel}). בואו נבדוק מה תעשו באתגר 10 שאלות:\n${shareUrl}`;
    return shareMessage(text);
  }, [mode, topic, score, totalAnswered, elapsedSec, shareUrl]);

  const copyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = shareUrl;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2500);
  };

  const beatFriend =
    friend &&
    mode === 'challenge' &&
    friend.seed === seed &&
    (score > friend.beat || (score === friend.beat && elapsedSec < friend.time));

  const remainingSec = Math.ceil(remainingMs / 1000);
  const sprintPct = (remainingMs / (SPRINT_SECONDS * 1000)) * 100;

  if (TRIAGE_ITEMS.length === 0) return <p className="card">השאלות האלה עדיין בכתיבה. בינתיים אפשר <a href="/practice/">לתרגל</a>.</p>;
  return (
    <div className="triage">
      {friend && (
        <div className="triage-banner" role="status">
          <strong>
            אתגר מחבר: לעקוף <span className="num">{friend.beat}/{challengeCount}</span> ב <span className="num">{friend.time}</span> שניות
          </strong>
          {friend.topic !== 'all' && <span> · נושא: {TOPIC_MAP[friend.topic].title}</span>}
        </div>
      )}

      {phase === 'setup' && (
        <div className="card triage-setup">
          <div className="triage-modes" role="group" aria-label="מצב תרגול">
            <button
              type="button"
              className={`triage-mode${mode === 'sprint' ? ' is-active' : ''}`}
              aria-pressed={mode === 'sprint'}
              onClick={() => setMode('sprint')}
            >
              <span className="triage-mode-title">60 שניות (ספרינט)</span>
              <span className="triage-mode-sub">כמה שיותר זיהויי טכניקה בדקה אחת, עם מד רצף ומשוב מיידי.</span>
            </button>
            <button
              type="button"
              className={`triage-mode${mode === 'challenge' ? ' is-active' : ''}`}
              aria-pressed={mode === 'challenge'}
              onClick={() => setMode('challenge')}
            >
              <span className="triage-mode-title">אתגר 10 שאלות (לשיתוף)</span>
              <span className="triage-mode-sub">סט קבוע לפי קוד אתגר: שני חברים עם אותו קישור מקבלים את אותן שאלות בדיוק.</span>
            </button>
          </div>

          <div className="filters" role="group" aria-label="סינון לפי נושא">
            <span>נושא:</span>
            <button
              type="button"
              className="chip"
              aria-pressed={topic === 'all'}
              onClick={() => {
                setTopic('all');
                if (friend && friend.topic !== 'all') setFriend(null);
              }}
            >
              כל הנושאים ({TRIAGE_ITEMS.length})
            </button>
            {TOPICS.map((t) => {
              const count = TRIAGE_ITEMS.filter((item) => item.topic === t.id).length;
              return (
                <button
                  key={t.id}
                  type="button"
                  className="chip"
                  aria-pressed={topic === t.id}
                  onClick={() => {
                    setTopic(t.id);
                    if (friend && friend.topic !== t.id) setFriend(null);
                  }}
                >
                  {t.title} ({count})
                </button>
              );
            })}
          </div>

          {(best.sprintScore > 0 || best.challengeBest) && (
            <div className="triage-best">
              {best.sprintScore > 0 && (
                <span>
                  שיא ספרינט: <strong className="num">{best.sprintScore}</strong>
                </span>
              )}
              {best.bestStreak > 1 && (
                <span>
                  רצף שיא: <strong className="num">{best.bestStreak}</strong>
                </span>
              )}
              {best.challengeBest && (
                <span>
                  שיא אתגר:{' '}
                  <strong className="num">
                    {best.challengeBest.score}/{best.challengeBest.total}
                  </strong>{' '}
                  ב <span className="num">{best.challengeBest.time}</span> שניות
                </span>
              )}
            </div>
          )}

          <div className="triage-start-row">
            <button
              type="button"
              className="btn btn-primary btn-big"
              onClick={() => startRound(mode, mode === 'challenge' ? seed : undefined)}
            >
              {mode === 'sprint' ? 'התחלת ספרינט 60 שניות' : `התחלת אתגר (${challengeCount} שאלות)`}
            </button>
            <span className="muted triage-hint">קיצורי מקלדת: 1 עד 4 לבחירה, Enter להמשך.</span>
          </div>
        </div>
      )}

      {phase === 'playing' && currentItem && (
        <div className="card triage-stage" data-topic={currentItem.topic}>
          <div className="triage-hud">
            <div className="triage-stat">
              <span className="triage-stat-label">{mode === 'sprint' ? 'זמן נותר' : 'שאלה'}</span>
              <strong className={`triage-stat-val num${mode === 'sprint' && remainingSec <= 10 ? ' is-urgent' : ''}`}>
                {mode === 'sprint' ? `${remainingSec} שנ׳` : `${index + 1}/${queue.length}`}
              </strong>
            </div>
            <div className="triage-stat">
              <span className="triage-stat-label">נכונות</span>
              <strong className="triage-stat-val num">{score}</strong>
            </div>
            <div className="triage-stat">
              <span className="triage-stat-label">רצף</span>
              <strong className={`triage-stat-val num${streak >= 3 ? ' is-hot' : ''}`}>{streak}</strong>
            </div>
            {mode === 'challenge' && (
              <div className="triage-stat">
                <span className="triage-stat-label">זמן</span>
                <strong className="triage-stat-val num">{elapsedSec} שנ׳</strong>
              </div>
            )}
            <button
              type="button"
              className="btn btn-quiet triage-quit"
              onClick={() => {
                clearAutoAdvance();
                setPhase('setup');
              }}
            >
              יציאה
            </button>
          </div>

          <div className="triage-bar" aria-hidden="true">
            <div
              className={`triage-bar-fill${mode === 'sprint' && remainingSec <= 10 ? ' is-urgent' : ''}`}
              style={{
                width:
                  mode === 'sprint'
                    ? `${sprintPct}%`
                    : `${((index + (picked !== null ? 1 : 0)) / queue.length) * 100}%`,
              }}
            />
          </div>

          <div className="triage-topic-row">
            <span className="tag plate">{TOPIC_MAP[currentItem.topic].title}</span>
          </div>

          <p className="triage-cue">
            <MathText text={currentItem.cue} />
          </p>

          <div className="triage-options" role="group" aria-label="אפשרויות למהלך ראשון">
            {currentItem.options.map((opt, idx) => {
              const isSelected = picked === idx;
              const isRight = idx === currentItem.correct;
              let cls = 'triage-opt';
              if (picked !== null) {
                if (isRight) cls += ' is-good';
                else if (isSelected) cls += ' is-bad';
                else cls += ' is-dim';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  className={cls}
                  disabled={picked !== null}
                  onClick={() => choose(idx)}
                >
                  <span className="triage-opt-num num">{idx + 1}</span>
                  <span className="triage-opt-text">
                    <MathText text={opt} />
                  </span>
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className={`triage-feedback ${picked === currentItem.correct ? 'is-good' : 'is-bad'}`} role="status">
              <div className="triage-feedback-body">
                <strong>{picked === currentItem.correct ? 'מדויק.' : 'לא הטכניקה הזאת.'}</strong>{' '}
                <MathText text={currentItem.why} />
              </div>
              <div className="triage-feedback-actions">
                {picked !== currentItem.correct && (
                  <a className="btn" href={`/lessons/${currentItem.unit}/`} target="_blank" rel="noreferrer">
                    לתת השיעור המתאים
                  </a>
                )}
                <button ref={nextBtnRef} type="button" className="btn btn-primary" onClick={advance}>
                  {mode === 'challenge' && index + 1 >= queue.length ? 'לתוצאות' : 'לשאלה הבאה'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'done' && (
        <div className="card triage-done">
          <h2>{mode === 'sprint' ? 'הספרינט הסתיים' : 'סיכום האתגר'}</h2>

          {friend && mode === 'challenge' && friend.seed === seed && (
            <p className={`triage-verdict ${beatFriend ? 'is-good' : 'is-bad'}`}>
              {beatFriend
                ? `עקפתם את האתגר (${friend.beat}/${challengeCount} ב ${friend.time} שניות).`
                : `הפעם לא עקפתם את האתגר (${friend.beat}/${challengeCount} ב ${friend.time} שניות). נסו שוב.`}
            </p>
          )}

          <div className="triage-summary-grid">
            <div className="triage-metric">
              <span className="triage-stat-label">ציון</span>
              <strong className="triage-metric-val num">
                {score}/{totalAnswered}
              </strong>
            </div>
            <div className="triage-metric">
              <span className="triage-stat-label">זמן</span>
              <strong className="triage-metric-val num">{elapsedSec} שנ׳</strong>
            </div>
            <div className="triage-metric">
              <span className="triage-stat-label">דיוק</span>
              <strong className="triage-metric-val num">{accuracy}%</strong>
            </div>
            <div className="triage-metric">
              <span className="triage-stat-label">רצף מירבי</span>
              <strong className="triage-metric-val num">{maxStreak}</strong>
            </div>
          </div>

          <div className="triage-share">
            <a className="btn btn-primary" href={whatsappHref} target="_blank" rel="noreferrer">
              שיתוף אתגר ב WhatsApp
            </a>
            <button type="button" className="btn" onClick={copyLink}>
              {copied ? 'הקישור הועתק' : 'העתקת קישור אתגר'}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                const fresh = makeSeed();
                setSeed(fresh);
                setFriend(null);
                startRound(mode, fresh);
              }}
            >
              סיבוב חדש
            </button>
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => {
                setFriend(null);
                setPhase('setup');
              }}
            >
              החלפת מצב או נושא
            </button>
          </div>

          {missed.length > 0 ? (
            <div className="triage-missed">
              <h3>מה שכדאי לחזק ({missed.length})</h3>
              <ul className="triage-missed-list">
                {missed.map((m, idx) => (
                  <li key={`${m.item.id}-${idx}`} data-topic={m.item.topic}>
                    <div className="triage-missed-head">
                      <span className="tag plate">{TOPIC_MAP[m.item.topic].title}</span>
                      <a href={`/lessons/${m.item.unit}/`}>חזרה לתת השיעור</a>
                    </div>
                    <p className="triage-missed-cue">
                      <MathText text={m.item.cue} />
                    </p>
                    <p className="triage-missed-ans">
                      <strong>המהלך הנכון: </strong>
                      <MathText text={m.item.options[m.item.correct]!} />
                    </p>
                    <p className="triage-missed-why muted">
                      <MathText text={m.item.why} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            totalAnswered > 0 && <p className="triage-perfect">ללא טעויות בסיבוב הזה.</p>
          )}
        </div>
      )}
    </div>
  );
}
