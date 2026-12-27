/** Replies of the moments on sequences and complex sequences: no guess yet, guessed but not yet checked, seen enough. */
import type { Said } from '../answer';
export { join, passed } from '../answer';

export interface Talk<G extends string> { /** before a guess */ start: string; /** repeats the guess */ said: Record<G, string>; /** what to do now */ go: string; /** what is right in the guess and what the drawing showed */ why: Record<G, string> }
export type Speak<G extends string> = ((g: G | '', done: boolean) => Said) & { all: () => Said[] };
export function talk<G extends string>(t: Talk<G>): Speak<G> {
  const say = (g: G | '', done: boolean): Said => (!g ? { text: t.start, done: false } : { text: `${t.said[g]} ${done ? t.why[g] : t.go}`, done });
  return Object.assign(say, { all: () => (['', ...Object.keys(t.said)] as (G | '')[]).flatMap((g) => [say(g, false), say(g, true)]) });
}
