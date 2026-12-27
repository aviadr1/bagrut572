/** Small parts shared by the moments of the topics vectors and space: a reply in three stages, and a memory of the places already visited. */
import { useState } from 'react';
import { join, passed, type Said } from '../answer';

export interface Texts<G extends string> { /** no guess yet */ ask: string; /** guessed, not moved far enough */ todo: string; /** repeats the guess */ said: Record<G, string>; /** what the drawing showed, for this guess */ end: Record<G, string> }
export function answer<G extends string>(g: G | '', done: boolean, t: Texts<G>): Said {
  if (!g) return { text: t.ask, done: false };
  return done ? { text: `${t.said[g]} ${t.end[g]}`, done: true } : { text: `${t.said[g]} ${t.todo}`, done: false };
}
/** A value on a slider that remembers which stops were visited. */
export function useStops(start: number, stops: readonly number[]) {
  const [v, setV] = useState(start); const [seen, setSeen] = useState<number[]>(() => passed(stops, start, start));
  const move = (to: number) => { const n = passed(stops, v, to); setSeen((s) => join(s, n)); setV(to); };
  return { v, move, seen, has: (...s: number[]) => s.every((x) => seen.includes(x)) };
}
