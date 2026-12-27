/** One part of a formula that KaTeX keeps whole, and what a line break after it would cut. */
export interface MathPart { width: number; /** what the part ends with */ end: 'arrow' | 'relation' | 'operator' | 'list' | 'none'; /** brackets that are still open after it */ depth: number }
const PRICE = { arrow: 0, list: 0, relation: 0.3, operator: 1.3, none: 2 };
/**
 * Where to break a formula into lines of at most `room` pixels: the indexes of the parts that end a line.
 * Few lines first, then breaks after an arrow or a relation, then after an operator, inside brackets only when nothing else fits,
 * and no short remainder on the last line.
 */
export function mathLines(parts: MathPart[], room: number): number[] {
  const n = parts.length, best: { cost: number; from: number }[] = [{ cost: 0, from: 0 }];
  for (let end = 1; end <= n; end++) {
    best[end] = { cost: Infinity, from: end - 1 };
    for (let from = end - 1, width = 0; from >= 0; from--) {
      width += parts[from]!.width;
      if (width > room + 0.5 && from < end - 1) break; // a single part that is too wide still gets a line
      const last = parts[end - 1]!, empty = Math.max(0, 1 - width / room);
      const cost = best[from]!.cost + 2 + empty * empty + (end === n ? 0 : PRICE[last.end] + (last.depth > 0 ? 4 : 0));
      if (cost < best[end]!.cost) best[end] = { cost, from };
    }
  }
  const out: number[] = [];
  for (let i = best[n]!.from; i > 0; i = best[i]!.from) out.unshift(i - 1);
  return out;
}
