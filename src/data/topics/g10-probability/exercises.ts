import type { Exercise } from '../../types';
import events from './exercises-01.ts';
import tables from './exercises-02.ts';
import conditional from './exercises-03.ts';

const exercises: Exercise[] = [...events, ...tables, ...conditional];
export default exercises;
