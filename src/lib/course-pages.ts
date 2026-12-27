/** Which courses have something to show on a page of a hub list. Build time only. */
import { getCollection } from 'astro:content';
import { ofTopic } from '../components/formulas/pages';
import { topicsOf, VISIBLE_COURSES, type Course } from '../data/courses';
import { TRIAGE_ITEMS } from '../data/triage';
import { VIDEOS } from '../data/videos';
import { SIMS } from './plot/registry';
import type { SitePage } from './site';

const ideas = await getCollection('ideas'), whys = await getCollection('formulas');
/** Topics that have something there. A page that is not listed serves every course. */
const NEEDS: Record<string, (topic: string) => boolean> = {
  '/ideas/': (t) => ideas.some((i) => i.id === t || i.id.startsWith(`${t}/`)),
  '/simulations/': (t) => SIMS.some((s) => s.topic === t),
  '/videos/': (t) => VIDEOS.some((v) => v.topic === t),
  '/triage/': (t) => TRIAGE_ITEMS.some((i) => i.topic === t),
  '/formulas/#why': (t) => ofTopic(whys, t).length > 0,
};
const fits = (c: Course, p: SitePage) => (!p.national || c.exams === 'national') && (!NEEDS[p.href] || topicsOf(c).some((t) => NEEDS[p.href]!(t.id)));
export const coursesWith = (p: SitePage) => VISIBLE_COURSES.filter((c) => fits(c, p)).map((c) => c.id);
