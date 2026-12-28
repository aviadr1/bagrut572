/** Original summaries with direct links to their authors. No script may request GuyAI pages.
 * See docs/content-permissions.md. The two A.M. mocks share a pair of PDFs. */
import { resourceById } from './resources.ts';
import { keyed } from './exam-catalog/base.ts';
import { mockSchema } from './exam-catalog/schemas.ts';
import mocks from './exam-catalog/linked-mocks.json' with { type: 'json' };

const anchor = (link: string, part?: string) => part ? link + '#' + part : link;
const catalog = keyed(mockSchema.array().parse(mocks), 'linked-mocks');
export const LINKED_MOCK_IDS = new Set(catalog.flatMap(m => m.resourceId ? [m.resourceId] : []));
export const MOCKS = catalog.map(({ resourceId, paper, solution, questions, ...mock }) => {
  const link = resourceId ? resourceById(resourceId, 'matkonet').url : paper!;
  return { ...mock, questions: questions.map(({ n, asks, units, fragment, solutionFragment }) => ({
    n, asks, units, url: anchor(link, fragment), solution: anchor(solution ?? link, solutionFragment ?? fragment),
  })) };
});
export type Mock = typeof MOCKS[number];
export type MockQuestion = Mock['questions'][number];

export function mocksForUnit(unit: string): (MockQuestion & { mock: Mock })[] {
  return MOCKS.flatMap((m) => m.questions.filter((q) => q.units.includes(unit)).map((q) => ({ ...q, mock: m })));
}
