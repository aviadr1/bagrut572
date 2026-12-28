import { keyed, unique } from './exam-catalog/base.ts';
import { assetSchema, lessonLinks } from './exam-catalog/schemas.ts';
import { SITTINGS } from './exam-catalog/papers.ts';
import assets from './exam-catalog/lesson-assets.json' with { type: 'json' };
import placements from './exam-catalog/lesson-links.json' with { type: 'json' };

export const MELUMAD_SITTINGS: Record<string, string> = Object.fromEntries(SITTINGS.map(s => [s.id, s.solution]));
export const GUYAI_SITTINGS: Record<string, string> = Object.fromEntries(SITTINGS.flatMap(s => s.guyai ? [[s.id, s.guyai]] : []));

const catalog = keyed(assetSchema.array().parse(assets), 'lesson-assets');
const byId = new Map(catalog.map(item => [item.id, item]));
const links = lessonLinks.array().parse(placements);
if (!unique(links.map(p => p.lesson))) throw new Error('Duplicate lesson link list');
function resolve(id: string) {
  const item = byId.get(id);
  if (!item) throw new Error('Unknown lesson resource: ' + id);
  const { title, url, source, access } = item;
  const info: [number, number, number] | Exclude<typeof access, 'counts'> =
    item.access === 'counts' ? [item.free, item.members, item.paid] : item.access;
  return { title, url, source, access: info };
}
export type SiteLink = ReturnType<typeof resolve>;
export const LESSON_LINKS: Record<string, SiteLink[]> = Object.fromEntries(links.map(p => [p.lesson, p.assets.map(resolve)]));
