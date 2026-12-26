/** Order of the formula pages, and which page explains which formula. */
import type { CollectionEntry } from 'astro:content';
import { TOPICS, type TopicId } from '../../data/curriculum';
export type FormulaPage = CollectionEntry<'formulas'>;
export const topicIdOf = (p: FormulaPage) => p.data.unit.split('/')[0] as TopicId;
export const inOrder = (pages: FormulaPage[]) => TOPICS.flatMap((t) => pages.filter((p) => topicIdOf(p) === t.id).sort((a, b) => a.data.order - b.data.order));
export const pageByFormula = (pages: FormulaPage[]) => new Map(pages.flatMap((p) => p.data.formulas.map((f) => [f, p.id] as const)));
