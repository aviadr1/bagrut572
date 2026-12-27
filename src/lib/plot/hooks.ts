import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
export const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const reducedMotion = (): boolean => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Width of an element in CSS pixels. The first render (server and client) uses the fallback. */
export function useWidth<T extends HTMLElement>(fallback: number) {
  const ref = useRef<T>(null); const [w, setW] = useState(fallback);
  useIso(() => {
    const el = ref.current; if (!el) return;
    const read = () => { const v = Math.round(el.clientWidth); if (v > 0) setW(v); };
    read(); const ro = new ResizeObserver(read); ro.observe(el); return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

/** Value that glides to its target. Jumps when the user prefers reduced motion. */
export function useGlide(target: number, tau = 90): number {
  const [v, setV] = useState(target); const cur = useRef(target);
  useEffect(() => {
    if (!Number.isFinite(target)) return;
    if (reducedMotion()) { cur.current = target; setV(target); return; }
    let id = 0; let last = performance.now();
    const step = (now: number) => {
      const d = target - cur.current;
      if (Math.abs(d) < 1e-3 * Math.max(1, Math.abs(target))) { cur.current = target; setV(target); return; }
      cur.current += d * (1 - Math.exp(-Math.max(1, now - last) / tau)); last = now; setV(cur.current); id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step); return () => cancelAnimationFrame(id);
  }, [target, tau]);
  return v;
}

/** Plays a value from `from` to `to`. With reduced motion it lands on `to` at once. */
export function usePlay(set: (v: number) => void) {
  const id = useRef(0); const [playing, setPlaying] = useState(false);
  const stop = useCallback(() => { cancelAnimationFrame(id.current); setPlaying(false); }, []);
  const play = (from: number, to: number, ms: number) => {
    cancelAnimationFrame(id.current);
    if (reducedMotion()) { set(to); return; }
    setPlaying(true); const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - t0) / ms)); set(from + (to - from) * t);
      if (t < 1) id.current = requestAnimationFrame(step); else setPlaying(false);
    };
    set(from); id.current = requestAnimationFrame(step);
  };
  useEffect(() => () => cancelAnimationFrame(id.current), []);
  return { play, stop, playing };
}
