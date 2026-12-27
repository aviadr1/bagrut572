import type { Exercise } from '../../types';
import factoring from './exercises-01.ts';
import powers from './exercises-02.ts';
import equations from './exercises-03.ts';

const exercises: Exercise[] = [...factoring, ...powers, ...equations];
export default exercises;
