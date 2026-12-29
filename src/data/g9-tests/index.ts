/** Grade 9 Track A printable worksheets and full tests, loaded from CMS-editable JSON. */
import { keyed } from '../exam-catalog/base.ts';
import { classTestSchema } from '../exam-catalog/authored.ts';
import tests from '../exam-catalog/g9-tests.json' with { type: 'json' };

export const G9_TESTS = keyed(classTestSchema.array().parse(tests), 'g9-tests');
export type G9Test = typeof G9_TESTS[number];
