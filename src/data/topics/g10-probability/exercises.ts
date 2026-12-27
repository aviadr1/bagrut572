import type { Exercise } from '../../types';
import events from './exercises-01.ts';
import tables from './exercises-02.ts';

const exercises: Exercise[] = [...events, ...tables];
export default exercises;
