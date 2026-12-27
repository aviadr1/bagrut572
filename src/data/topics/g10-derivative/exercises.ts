import type { Exercise } from '../../types';
import rate from './exercises-01.ts';
import rules from './exercises-02.ts';
import tangent from './exercises-03.ts';

const exercises: Exercise[] = [...rate, ...rules, ...tangent];
export default exercises;
