import type { Exercise } from '../../types';
import method from './exercises-01.ts';
import geometry from './exercises-02.ts';
import graphs from './exercises-03.ts';
import roots from './exercises-04.ts';

const exercises: Exercise[] = [...method, ...geometry, ...graphs, ...roots];
export default exercises;
