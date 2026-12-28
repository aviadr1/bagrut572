import { checkUnique, readAids } from './aids/read';
import { motivationFile } from './aids/schema';

const files = import.meta.glob('./aids/motivation/*.yaml', { eager: true, query: '?raw', import: 'default' });
const entries = readAids(files, motivationFile, (data) => data.entries.map((e) => e.unit))
  .flatMap(({ data }) => data.entries);
checkUnique(entries.map((e) => e.unit), 'motivation unit');

/** Optional opening paragraph, indexed by unit. */
export const WHY: Record<string, string> = Object.fromEntries(entries.map(({ unit, text }) => [unit, text]));
