import type { Exercise } from '../../types';
import l1 from './exercises-01.ts';
import l2 from './exercises-02.ts';
import l3 from './exercises-03.ts';

const exercises: Exercise[] = [...l1, ...l2, ...l3];
export default exercises;
