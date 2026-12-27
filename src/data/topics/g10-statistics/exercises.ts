import type { Exercise } from '../../types';
import data from './exercises-01.ts';
import graphs from './exercises-02.ts';
import center from './exercises-03.ts';
import spread from './exercises-04.ts';

const exercises: Exercise[] = [...data, ...graphs, ...center, ...spread];
export default exercises;
