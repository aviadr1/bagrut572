import type { Exercise } from '../../types';
import factoring from './exercises-01.ts';
import powers from './exercises-02.ts';

const exercises: Exercise[] = [...factoring, ...powers];
export default exercises;
