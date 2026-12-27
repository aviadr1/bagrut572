import type { Exercise } from '../../types';
import factoring from './exercises-01.ts';
import powers from './exercises-02.ts';
import equations from './exercises-03.ts';
import systems from './exercises-04.ts';
import inequalities from './exercises-05.ts';
import fractions from './exercises-06.ts';

const exercises: Exercise[] = [...factoring, ...powers, ...equations, ...systems, ...inequalities, ...fractions];
export default exercises;
