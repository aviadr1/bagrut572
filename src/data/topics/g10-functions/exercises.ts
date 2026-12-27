import type { Exercise } from '../../types';
import one from './exercises-01.ts';
import two from './exercises-02.ts';
import three from './exercises-03.ts';
import four from './exercises-04.ts';
import five from './exercises-05.ts';

const exercises: Exercise[] = [...one, ...two, ...three, ...four, ...five];
export default exercises;
