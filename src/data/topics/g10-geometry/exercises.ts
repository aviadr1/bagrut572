import type { Exercise } from '../../types';
import l1 from './exercises-01.ts';
import l2 from './exercises-02.ts';
import l3 from './exercises-03.ts';
import l4 from './exercises-04.ts';
import l5 from './exercises-05.ts';

const exercises: Exercise[] = [...l1, ...l2, ...l3, ...l4, ...l5];
export default exercises;
