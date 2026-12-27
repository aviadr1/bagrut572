import type { Exercise } from '../../types';
import method from './exercises-01.ts';
import geometry from './exercises-02.ts';

const exercises: Exercise[] = [...method, ...geometry];
export default exercises;
