/** Load only this unit's authored record and, where needed, its reviewed math/graphics callbacks. */
import type { Guided, Preview } from '../data/interactive/types';
import type { GuideRecord } from '../data/interactive/schema';
import type { GuideAdapter } from '../data/interactive/decode';

const records = import.meta.glob<GuideRecord>('../data/guides/*/*/*.json', { import: 'default' });
const adapters = import.meta.glob<GuideAdapter>('../data/interactive/*/*/*.ts', { import: 'default' });
const path = (id: string) => '../data/guides/' + id + '.json';
export const GUIDED_IDS = Object.keys(records).map(p => p.slice('../data/guides/'.length, -'.json'.length)).sort();
export const hasGuided = (id: string): boolean => path(id) in records;

/** Stable guide slots double as link targets, even if other previews are hidden. */
export function activities(guide: Guided) {
  const items: { slot: number | 'lab'; step: Preview }[] = guide.steps.flatMap((step, index) =>
    step.kind === 'manipulate' && step.preview !== 'guidedOnly' ? [{ slot: index + 1, step }] : []);
  if (guide.lab) items.push({ slot: 'lab', step: guide.lab });
  const first = items.find(a => a.step.preview === 'featured') ?? items.find(a => a.step.widget.intro) ?? items[0];
  return { items, first };
}

export async function loadGuided(id: string): Promise<Guided | null> {
  if (!hasGuided(id)) return null;
  // The publisher validates all data before generating static pages. No validation library on the student's device.
  const [raw, behavior, { decodeGuide }, validator] = await Promise.all([
    records[path(id)](),
    adapters['../data/interactive/' + id + '.ts']?.(),
    import('../data/interactive/decode'),
    import.meta.env.SSR ? import('../data/interactive/schema') : undefined,
  ]);
  if (raw.unit !== id) throw new Error('Guide unit does not match filename: ' + id);
  return decodeGuide(validator ? validator.guideSchema.parse(raw) : raw, behavior);
}
