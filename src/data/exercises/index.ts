import type { Exercise } from '../types';
import { defaults } from '../topics/collect';
import sequences from './sequences';
import complex from './complex';
import complexSequences from './complex-sequences';
import vectors from './vectors';
import space from './space';
import analytic from './analytic';
import expLog from './exp-log';
import growth from './growth';
import sequencesDrills from './drills/sequences';
import complexDrills from './drills/complex';
import complexSequencesDrills from './drills/complex-sequences';
import expLogDrills from './drills/exp-log';
import growthDrills from './drills/growth';
import vectorsDrills from './drills/vectors';
import analyticDrills from './drills/analytic';
import spaceDrills from './drills/space';
export const EXERCISES: Exercise[] = [...sequences, ...complex, ...complexSequences, ...vectors, ...space, ...analytic, ...expLog, ...growth,
  ...sequencesDrills, ...complexDrills, ...complexSequencesDrills, ...expLogDrills, ...growthDrills, ...vectorsDrills, ...analyticDrills, ...spaceDrills,
  // Later topics keep their exercises in their own folder, and are found by themselves.
  ...defaults(import.meta.glob<{ default: Exercise[] }>('../topics/*/exercises.ts', { eager: true })).flat()];
