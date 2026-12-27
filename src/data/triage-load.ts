/** "Which technique" questions in the browser: only of the topics that are asked for, in the order of triage.ts. */
import type { TopicId } from './curriculum';
import type { TriageItem } from './triage';
const FILES = import.meta.glob<{ default: TriageItem[] }>('./topics/*/triage.ts');
export async function loadTriage(topics: TopicId[]): Promise<TriageItem[]> {
  const want = new Set(topics), later = Object.keys(FILES).filter((p) => want.has(p.split('/')[2] as TopicId)).sort();
  const files = [...(later.length < want.size ? [import('./triage-572')] : []), ...later.map((p) => FILES[p]!())];
  return (await Promise.all(files)).flatMap((f) => f.default).filter((i) => want.has(i.topic));
}
