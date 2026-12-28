import type { TopicId } from './curriculum';
import type { SheetExtras } from './topics/types';
import { readAids } from './aids/read';
import { sheetFile } from './aids/schema';

const files = import.meta.glob('./aids/sheets/*.yaml', { eager: true, query: '?raw', import: 'default' });
export const SHEET_EXTRAS: Partial<Record<TopicId, SheetExtras>> = Object.fromEntries(
  readAids(files, sheetFile).map(({ topic, data: { triage, mistakes } }) => [topic, { triage, mistakes }]),
);
