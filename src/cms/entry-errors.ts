import { simCopyErrors } from './sim-copy';
import { momentErrors } from './moments';
import { files } from '../data/syllabus/files';
import { curriculumSchema } from '../data/syllabus/schema';
import { mapSchema } from '../data/syllabus/map';
import { examErrors } from './exams';
import { aidErrors } from './aids';
import { parseSimulation } from '../lib/plot/registry';
import { simName } from '../lib/plot/simulation-options';
import { formulaErrors } from './body';
import { documentErrors } from './documents';
import { exerciseErrors } from './exercises';
import { guideErrors } from './guides';
import { outbound } from '../data/document-schema';
import { readVideos, checkResources } from '../data/validate';

export function entryErrors(data: Record<string, unknown>, collection: string, slug: string, file?: string) {
  const errors: Record<string, string[]> = {};
  const isDoc = collection.startsWith('lessons-') || collection === 'ideas' || collection === 'proofs';
  function visit(value: unknown, path: string) {
    if (typeof value === 'object' && value !== null) {
      for (const [k, v] of Object.entries(value)) visit(v, path ? path + '.' + k : k);
    } else if (typeof value === 'string' && path !== 'body' && path !== 'overviewBody') {
      if (/(^|\.)(url|feedback|share)$/.test(path) && value && !outbound.safeParse(value).success)
        errors[path] = ['קישור לא תקין'];
      else if (value.includes('$')) {
        const wrong = formulaErrors(value);
        if (wrong.length) errors[path] = wrong;
      }
    }
  }
  visit(data, '');
  const problems = isDoc ? documentErrors(data, slug, collection) :
    [...examErrors(collection, data, file ?? slug), ...momentErrors(collection, data, file),
      ...simCopyErrors(collection, data, file ?? slug), ...aidErrors(collection, data), ...exerciseErrors(collection, data), ...guideErrors(collection, data)];
  try {
    const target = file ?? slug;
    if (collection === 'curriculum-topics') {
      curriculumSchema.parse({ ...files, topics: { ...files.topics, [target.slice(6)]: data } });
    }
    if (collection === 'curriculum') {
      if (target === 'topic-map') mapSchema.parse(data);
      else if (target === 'course-order') curriculumSchema.parse({ ...files, order: data });
      else curriculumSchema.parse({ ...files, courses: { ...files.courses, [target.slice(7)]: data } });
    }
    if (collection === 'simulations') parseSimulation(simName.parse(file ?? slug), data);
    if (collection === 'videos' || collection.startsWith('videos-')) readVideos([data]);
    if (collection === 'resources') checkResources([data]);
  } catch (e) { problems.push(String(e)); }
  if (problems.length) errors[''] = problems;
  return errors;
}
