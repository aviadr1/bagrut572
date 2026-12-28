import type { TopicId } from './curriculum';
import type { TriageFile } from './aids/schema';
import { triageItems, type TriageItem } from './triage-record';

/** One lazy chunk per topic. Keep seeded challenges in their published order,
 * independent of the selection order and of which chunk arrives first. */
const files = import.meta.glob<TriageFile>('./aids/triage/*.json', { import: 'default' });
export async function loadTriage(topics: TopicId[]): Promise<TriageItem[]> {
  const requests = [...new Set(topics)].flatMap((topic) => {
    const load = files[`./aids/triage/${topic}.json`];
    return load ? [load().then((data) => ({ topic, data }))] : [];
  });
  return (await Promise.all(requests)).sort((a, b) => a.data.order - b.data.order).flatMap(triageItems);
}
