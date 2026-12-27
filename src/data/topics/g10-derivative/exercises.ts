import type { Exercise } from '../../types';
import rate from './exercises-01.ts';
import rules from './exercises-02.ts';
import tangent from './exercises-03.ts';
import study from './exercises-04.ts';
import graphs from './exercises-05.ts';

const exercises: Exercise[] = [...rate, ...rules, ...tangent, ...study, ...graphs];
export default exercises;
