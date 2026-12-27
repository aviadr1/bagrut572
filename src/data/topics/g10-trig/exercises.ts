import type { Exercise } from '../../types.ts';
import ratios from './exercises-01.ts';
import values from './exercises-02.ts';
import shapes from './exercises-03.ts';

const list: Exercise[] = [...ratios, ...values, ...shapes];
export default list;
