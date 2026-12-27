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
/** Every reply a question can give, for checkReplies in the tests. */
export const allReplies = <T extends string>(options: readonly T[], reply: (g: T | '', reached: boolean) => Said): Said[] => (['', ...options] as (T | '')[]).flatMap((g) => [reply(g, false), reply(g, true)]);
