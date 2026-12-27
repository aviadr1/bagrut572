import type { Exercise } from '../../types';
import events from './exercises-01.ts';
import tables from './exercises-02.ts';
import conditional from './exercises-03.ts';
import trees from './exercises-04.ts';

const exercises: Exercise[] = [...events, ...tables, ...conditional, ...trees];
export default exercises;
