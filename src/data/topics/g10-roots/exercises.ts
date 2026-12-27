import type { Exercise } from '../../types';
// With the extension, so that the check scripts can load this file with plain node.
import meet from './exercises-01.ts';
import equations from './exercises-02.ts';

const exercises: Exercise[] = [...meet, ...equations];
export default exercises;
