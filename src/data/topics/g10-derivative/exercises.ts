import type { Exercise } from '../../types';
import rate from './exercises-01.ts';
import rules from './exercises-02.ts';

const exercises: Exercise[] = [...rate, ...rules];
export default exercises;
