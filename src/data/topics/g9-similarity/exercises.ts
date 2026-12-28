import type { Exercise } from '../../types';
import theorems from './exercises-01.ts';
import ratios from './exercises-02.ts';

const exercises: Exercise[] = [...theorems, ...ratios];
export default exercises;
