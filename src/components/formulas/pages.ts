/** Order of the formula pages, and which page explains which formula. */
import type { CollectionEntry } from 'astro:content';
import type { TopicId } from '../../data/curriculum';
import { coursesOf } from '../../data/courses';
import { FORMULAS } from '../../data/formulas';
export type FormulaPage = CollectionEntry<'formulas'>;
export const topicIdOf = (p: FormulaPage) => p.data.unit.split('/')[0] as TopicId;
/** Formula pages of one topic, in order. */
export const ofTopic = (pages: FormulaPage[], topic: string) => pages.filter((p) => topicIdOf(p) === topic).sort((a, b) => a.data.order - b.data.order);
const sameCourse = (a: string, b: string) => coursesOf(a).some((c) => coursesOf(b).includes(c));
/** The page that explains a formula of this topic. Two courses can have a formula of the same name, so another course is never looked at. */
export const pageOf = (pages: FormulaPage[], title: string, topic: string) => {
  const own = pages.filter((p) => p.data.formulas.includes(title));
  return own.find((p) => topicIdOf(p) === topic) ?? own.find((p) => sameCourse(topicIdOf(p), topic));
};
/** The formulas that a page explains, by the same rule. */
export const formulasOf = (page: FormulaPage) => page.data.formulas.map((title) => {
  const topic = topicIdOf(page), of = FORMULAS.map((g) => ({ g, f: g.items.find((f) => f.title === title) })).filter((x) => x.f);
  return (of.find((x) => x.g.topic === topic) ?? of.find((x) => sameCourse(x.g.topic, topic)))!.f!;
});
