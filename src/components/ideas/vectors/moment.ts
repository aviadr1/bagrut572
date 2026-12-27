/** Small parts shared by the moments of the topics vectors and space: a reply in three stages, and a memory of the places already visited. */
import { useState } from 'react';
import type { Said } from '../Story';

export interface Texts<G extends string> { /** no guess yet */ ask: string; /** guessed, not moved far enough */ todo: string; /** repeats the guess */ said: Record<G, string>; /** what the drawing showed, for this guess */ end: Record<G, string> }
export function answer<G extends string>(g: G | '', done: boolean, t: Texts<G>): Said {
  if (!g) return { text: t.ask, done: false };
  return done ? { text: `${t.said[g]} ${t.end[g]}`, done: true } : { text: `${t.said[g]} ${t.todo}`, done: false };
}
/** Stops between two values, both ends included: a slider that jumps over a stop has still shown it. */
export const passed = (stops: readonly number[], from: number, to: number): number[] => stops.filter((s) => s >= Math.min(from, to) - 1e-9 && s <= Math.max(from, to) + 1e-9);
/** A value on a slider that remembers which stops were visited. */
export function useStops(start: number, stops: readonly number[]) {
  const [v, setV] = useState(start); const [seen, setSeen] = useState<number[]>(() => passed(stops, start, start));
  const move = (to: number) => { const n = passed(stops, v, to); if (n.some((s) => !seen.includes(s))) setSeen((s) => [...new Set([...s, ...n])]); setV(to); };
  return { v, move, seen, has: (...s: number[]) => s.every((x) => seen.includes(x)) };
}
