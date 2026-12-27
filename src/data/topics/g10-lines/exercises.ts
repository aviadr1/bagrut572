import type { Exercise } from '../../types';
import points from './exercises-01.ts';
import equation from './exercises-02.ts';
import pairs from './exercises-03.ts';
import shapes from './exercises-04.ts';

/** One file per lesson. Ids: lesson, unit, number (1101 = lesson 1, unit 1); numbers from 51 are quiz items. */
const exercises: Exercise[] = [...points, ...equation, ...pairs, ...shapes];
export default exercises;
