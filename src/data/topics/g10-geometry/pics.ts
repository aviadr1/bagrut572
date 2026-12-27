/** The drawings of the unit texts, by name. Used by components/figures/g10-geometry/Geo.astro. */
import type { Figure } from '../../interactive/types';
import { PICS_01 } from './pics-01.ts';

export const PICS: Record<string, Figure> = { ...PICS_01 };
