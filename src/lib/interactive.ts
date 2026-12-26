/** Finds guided lessons by unit id. Each one is its own chunk; nothing is loaded before the student starts. */
import type { Guided } from '../data/interactive/types';
const FILES = import.meta.glob<{ default: Guided }>('../data/interactive/*/*/*.ts');
const path = (unitId: string) => `../data/interactive/${unitId}.ts`;
export const GUIDED_IDS = Object.keys(FILES).map((p) => p.slice('../data/interactive/'.length, -'.ts'.length)).sort();
export const hasGuided = (unitId: string): boolean => path(unitId) in FILES;
export const loadGuided = async (unitId: string): Promise<Guided | null> => (await FILES[path(unitId)]?.())?.default ?? null;
