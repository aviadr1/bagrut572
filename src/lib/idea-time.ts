/** Honest time for an idea page: reading, plus the minutes a student spends guessing, moving and reading the reply. */
const WORDS_PER_MINUTE = 130; const MINUTES_PER_MOMENT = 1.5;
export function ideaParts(body: string): { words: number; moments: number } {
  const text = body.replace(/^(import|export) .*$/gm, ' ');
  const moments = text.match(/\bclient:(visible|load|idle)\b/g)?.length ?? 0;
  const math = text.match(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g)?.length ?? 0;
  const words = text.replace(/^<[A-Z][\s\S]*?\/>$/gm, ' ').replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, ' ').match(/[א-ת][א-ת״׳־"']*/g)?.length ?? 0;
  return { words: words + math, moments };
}
export function ideaTime(body: string): string {
  const { words, moments } = ideaParts(body); const min = Math.max(2, Math.round(words / WORDS_PER_MINUTE + moments * MINUTES_PER_MOMENT));
  if (!moments) return `בערך ${min} דקות קריאה`;
  return `בערך ${min} דקות, כולל ${moments === 1 ? 'התנסות אחת' : `${moments} התנסויות`}`;
}
