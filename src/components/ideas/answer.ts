/** Builds the reply to a guess in its three stages. No React, so that the replies of a page can be tested. */
export interface Said { text: string; done: boolean }
export interface Answers<T extends string> {
  /** Before a guess. */ ask: string;
  /** Guessed, but the drawing has not settled it yet. */ go: string;
  /** For each guess: the guess repeated ("ניחשתם ..."), and what the drawing showed about it. */ options: Record<T, readonly [said: string, why: string]>;
}
export function answer<T extends string>(g: T | '', reached: boolean, a: Answers<T>): Said {
  if (!g) return { text: a.ask, done: false };
  const [said, why] = a.options[g];
  return { text: `${said} ${reached ? why : a.go}`, done: reached };
}
/** Stops between two values, both ends included: a slider that jumps over a stop has still shown it. */
export const passed = (stops: readonly number[], from: number, to: number): number[] => stops.filter((s) => s >= Math.min(from, to) - 1e-9 && s <= Math.max(from, to) + 1e-9);
/** Adds what was just seen. The same array comes back when nothing is new. */
export const join = <T,>(seen: T[], more: T[]): T[] => (more.every((m) => seen.includes(m)) ? seen : [...new Set([...seen, ...more])]);
/** Every reply a question can give, for checkReplies in the tests. */
export const allReplies = <T extends string>(options: readonly T[], reply: (g: T | '', reached: boolean) => Said): Said[] => (['', ...options] as (T | '')[]).flatMap((g) => [reply(g, false), reply(g, true)]);
