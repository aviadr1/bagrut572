import type { Resource } from './types';
import data from './resources.json' with { type: 'json' };
import { checkResources } from './validate.ts';
/**
 * The resources themselves are in resources.json, so the editor at /admin/ can change them.
 * Ministry file layout: <year>/<sitting folder>/HEB/<code>.pdf. Check every link with: node scripts/verify/resources.mjs
 */
export const RESOURCES: Resource[] = checkResources(data);
