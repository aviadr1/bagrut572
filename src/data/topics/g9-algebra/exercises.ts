import type { Exercise } from '../../types.ts';
import lesson1 from './exercises-01.ts';
import lesson2 from './exercises-02.ts';
import lesson3 from './exercises-03.ts';

const exercises: Exercise[] = [...lesson1, ...lesson2, ...lesson3];
export default exercises;
