/** Every drawing of the unit texts of this topic, by name. One file for each lesson. */
import type { Figure } from '../../interactive/types';
import { PICS_01 } from './pics-01.ts';
import { PICS_02 } from './pics-02.ts';
import { PICS_03 } from './pics-03.ts';
import { PICS_04 } from './pics-04.ts';
import { PICS_05 } from './pics-05.ts';

export const PICS: Record<string, Figure> = { ...PICS_01, ...PICS_02, ...PICS_03, ...PICS_04, ...PICS_05 };
