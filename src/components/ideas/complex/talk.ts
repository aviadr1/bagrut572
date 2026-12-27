/** Shared by the pages on complex numbers: the three stages of a reply, and which marked places a movement went through. */
import type { Said } from '../Story';
export interface Talk<G extends string> { /** no guess yet */ start: string; /** repeats the guess */ said: Record<G, string>; /** guessed, not moved yet */ go: string; /** what the drawing showed */ end: Record<G, string> }
export const talk = <G extends string>(g: G | '', reached: boolean, t: Talk<G>): Said => (!g ? { text: t.start, done: false } : reached ? { text: `${t.said[g]} ${t.end[g]}`, done: true } : { text: `${t.said[g]} ${t.go}`, done: false });
export const passed = (list: readonly number[], from: number, to: number): number[] => list.filter((s) => s >= Math.min(from, to) - 1e-9 && s <= Math.max(from, to) + 1e-9);
export const join = <T,>(old: T[], more: T[]): T[] => [...new Set([...old, ...more])];
