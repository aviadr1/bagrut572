// Static imports work in plain Node, Astro and hydrated components. Display order comes from the records.
import analytic from '../topics/analytic/topic.json' with { type: 'json' };
import complex from '../topics/complex/topic.json' with { type: 'json' };
import complexSequences from '../topics/complex-sequences/topic.json' with { type: 'json' };
import expLog from '../topics/exp-log/topic.json' with { type: 'json' };
import g10Algebra from '../topics/g10-algebra/topic.json' with { type: 'json' };
import g10Derivative from '../topics/g10-derivative/topic.json' with { type: 'json' };
import g10Extremum from '../topics/g10-extremum/topic.json' with { type: 'json' };
import g10Functions from '../topics/g10-functions/topic.json' with { type: 'json' };
import g10Geometry from '../topics/g10-geometry/topic.json' with { type: 'json' };
import g10Lines from '../topics/g10-lines/topic.json' with { type: 'json' };
import g10Probability from '../topics/g10-probability/topic.json' with { type: 'json' };
import g10Roots from '../topics/g10-roots/topic.json' with { type: 'json' };
import g10Statistics from '../topics/g10-statistics/topic.json' with { type: 'json' };
import g10Trig from '../topics/g10-trig/topic.json' with { type: 'json' };
import g9Algebra from '../topics/g9-algebra/topic.json' with { type: 'json' };
import g9Geometry from '../topics/g9-geometry/topic.json' with { type: 'json' };
import g9Graphs from '../topics/g9-graphs/topic.json' with { type: 'json' };
import g9Probability from '../topics/g9-probability/topic.json' with { type: 'json' };
import g9Similarity from '../topics/g9-similarity/topic.json' with { type: 'json' };
import growth from '../topics/growth/topic.json' with { type: 'json' };
import sequences from '../topics/sequences/topic.json' with { type: 'json' };
import space from '../topics/space/topic.json' with { type: 'json' };
import vectors from '../topics/vectors/topic.json' with { type: 'json' };
import course572 from './572.json' with { type: 'json' };
import grade10 from './g10-4.json' with { type: 'json' };
import grade9 from './g9-a.json' with { type: 'json' };
import order from './order.json' with { type: 'json' };

export const topicFiles = {
  analytic,
  complex,
  'complex-sequences': complexSequences,
  'exp-log': expLog,
  'g10-algebra': g10Algebra,
  'g10-derivative': g10Derivative,
  'g10-extremum': g10Extremum,
  'g10-functions': g10Functions,
  'g10-geometry': g10Geometry,
  'g10-lines': g10Lines,
  'g10-probability': g10Probability,
  'g10-roots': g10Roots,
  'g10-statistics': g10Statistics,
  'g10-trig': g10Trig,
  'g9-algebra': g9Algebra,
  'g9-geometry': g9Geometry,
  'g9-graphs': g9Graphs,
  'g9-probability': g9Probability,
  'g9-similarity': g9Similarity,
  growth,
  sequences,
  space,
  vectors,
};
export const courseFiles = {
  '572': course572,
  'g10-4': grade10,
  'g9-a': grade9,
};
export const files = { order, topics: topicFiles, courses: courseFiles };
