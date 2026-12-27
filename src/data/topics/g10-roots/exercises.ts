import type { Exercise } from '../../types';
// With the extension, so that the check scripts can load this file with plain node.
import meet from './exercises-01.ts';
import equations from './exercises-02.ts';
import derivative from './exercises-03.ts';
import investigation from './exercises-04.ts';

const exercises: Exercise[] = [...meet, ...equations, ...derivative, ...investigation];
export default exercises;
