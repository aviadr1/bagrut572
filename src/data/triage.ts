import { checkUnique, readAids } from './aids/read';
import { triageFile } from './aids/schema';
import { triageItems } from './triage-record';
export type { TriageItem } from './triage-record';

/** Validate every topic at publication. The browser imports only triage-load.ts. */
const files = import.meta.glob('./aids/triage/*.json', { eager: true, import: 'default' });
export const TRIAGE_ITEMS = readAids(files, triageFile, (data) => data.items.map((i) => i.unit)).flatMap(triageItems);
checkUnique(TRIAGE_ITEMS.map((i) => i.id), 'triage id');
