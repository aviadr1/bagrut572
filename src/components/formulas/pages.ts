/** Order of the formula pages, and which page explains which formula. */
import type { CollectionEntry } from 'astro:content';
import type { TopicId } from '../../data/curriculum';
import { coursesOf } from '../../data/courses';
import { FORMULAS } from '../../data/formulas';
import legacyReferences from './legacy-references.json';

export type FormulaPage = CollectionEntry<'formulas'>;
export const topicIdOf = (p: FormulaPage) => p.data.unit.split('/')[0] as TopicId;
/** Formula pages of one topic, in order. */
export const ofTopic = (pages: FormulaPage[], topic: string) => pages.filter((p) => topicIdOf(p) === topic).sort((a, b) => a.data.order - b.data.order);
const sameCourse = (a: string, b: string) => coursesOf(a).some((c) => coursesOf(b).includes(c));

/** Keep the original 115 references until the corresponding MDX uses IDs.
 * These keys never track edits to the display title. Prefer the page's own topic. */
const aliases: Record<string, string> = legacyReferences;
const entries = FORMULAS.flatMap((g) => g.items.map((formula) => ({ topic: g.topic, formula })));
export function resolveFormula(reference: string, topic: string) {
  const matches = entries.filter(({ formula }) => formula.id === reference || aliases[formula.id] === reference);
  const match = matches.find((e) => e.topic === topic) ?? matches.find((e) => sameCourse(e.topic, topic));
  if (!match) throw new Error(`Unknown formula reference in ${topic}: ${reference}`);
  return match.formula;
}

export const formulasOf = (page: FormulaPage) =>
  page.data.formulas.map((ref) => resolveFormula(ref, topicIdOf(page)));

/** Accept the old formula list's title argument while that caller moves to IDs. */
export function pageOf(pages: FormulaPage[], idOrTitle: string, topic: string) {
  const formula = entries.find((e) => e.topic === topic && e.formula.id === idOrTitle)?.formula
    ?? entries.find((e) => e.topic === topic && e.formula.title === idOrTitle)?.formula;
  if (!formula) return undefined;
  const own = pages.filter((p) => p.data.formulas.some((ref) =>
    (ref === formula.id || ref === aliases[formula.id]) && resolveFormula(ref, topicIdOf(p)).id === formula.id));
  return own.find((p) => topicIdOf(p) === topic) ?? own.find((p) => sameCourse(topicIdOf(p), topic));
}
