import type { TopicId } from './curriculum';
import { defaults } from './topics/collect';
import OWN from './triage-572';

export interface TriageItem {
  id: string;
  topic: TopicId;
  cue: string;
  options: [string, string, string, string];
  correct: 0 | 1 | 2 | 3;
  why: string;
  unit: string;
}

/** All of them, for pages and tests. In the browser: triage-load.ts. */
export const TRIAGE_ITEMS: TriageItem[] = [...OWN, ...defaults(import.meta.glob<{ default: TriageItem[] }>('./topics/*/triage.ts', { eager: true })).flat()];
