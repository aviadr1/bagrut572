/** Shared by the pages on complex numbers: the three stages of a reply, and which marked places a movement went through. */
import type { Said } from '../answer';
export { join, passed } from '../answer';
export interface Talk<G extends string> { /** no guess yet */ start: string; /** repeats the guess */ said: Record<G, string>; /** guessed, not moved yet */ go: string; /** what the drawing showed */ end: Record<G, string> }
export const talk = <G extends string>(g: G | '', reached: boolean, t: Talk<G>): Said => (!g ? { text: t.start, done: false } : reached ? { text: `${t.said[g]} ${t.end[g]}`, done: true } : { text: `${t.said[g]} ${t.go}`, done: false });
