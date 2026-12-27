import type { Exercise } from '../../types.ts';
import ratios from './exercises-01.ts';
import values from './exercises-02.ts';

const list: Exercise[] = [...ratios, ...values];
export default list;
