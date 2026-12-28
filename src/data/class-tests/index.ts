import { topicOf } from '../curriculum.ts';
import { keyed, unique } from '../exam-catalog/base.ts';
import { settingsSchema } from '../exam-catalog/schemas.ts';
import { classTestSchema } from '../exam-catalog/authored.ts';
import tests from '../exam-catalog/class-tests.json' with { type: 'json' };
import settings from '../exam-catalog/class-settings.json' with { type: 'json' };

const config = settingsSchema.parse(settings);
const all = keyed(classTestSchema.array().parse(tests), 'class-tests');
export const TEST_GROUPS = keyed(config.groups, 'class groups').map(({ tests, ...group }) => ({
  ...group, tests: tests.map(id => {
    const test = all.find(t => t.id === id);
    if (!test) throw new Error('Unknown class test ' + id);
    return test;
  }),
}));
export const CLASS_TESTS = TEST_GROUPS.flatMap(g => g.tests);
if (CLASS_TESTS.length !== all.length || !unique(CLASS_TESTS.map(t => t.id))) throw new Error('Assign each test to one group');
export type ClassTest = typeof CLASS_TESTS[number];
export type TestGroup = typeof TEST_GROUPS[number];
export const CHAPTERS: Record<string, string> = Object.fromEntries(keyed(config.chapters, 'chapters').map(c => [c.id, c.name]));
export const CLASS_SHEET = config.sheet;
export const CLASS_PRINT = { heading: config.heading, instructions: config.instructions };
export const CLASS_DESCRIPTIONS = new Map(CLASS_TESTS.map(test => {
  const matches = config.formats.filter(f => f.minutes === test.minutes && f.questions === test.questions.length && f.choose === test.choose);
  if (matches.length !== 1) throw new Error('Expected one exam description for ' + test.id);
  for (const q of test.questions) {
    if (q.chapter && !CHAPTERS[q.chapter]) throw new Error('Unknown chapter on ' + q.id);
  }
  return [test.id, matches[0]!.description];
}));
export const topicsOfTest = (t: ClassTest) => [...new Set(t.questions.flatMap((q) => q.parts.map((x) => x.review!.split('/')[0]!)))];
export const isReady = (t: ClassTest) => topicsOfTest(t).every((id) => topicOf(id)?.ready);
