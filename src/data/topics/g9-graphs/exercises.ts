import type { Exercise } from '../../types';
import one from './exercises-01.ts';
import two from './exercises-02.ts';

const exercises: Exercise[] = [...one, ...two];
export default exercises;
