import type { Exercise } from '../../types';
import one from './exercises-01.ts';
import two from './exercises-02.ts';
import three from './exercises-03.ts';
import four from './exercises-04.ts';

const exercises: Exercise[] = [...one, ...two, ...three, ...four];
export default exercises;
