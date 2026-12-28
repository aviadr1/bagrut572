import { z } from 'zod';
import { ALL_TOPICS, type TopicId } from '../../data/curriculum';
import { SIM_OPTIONS, simNames, simName, filterNames, type SimName, type SimProps } from './simulation-options';

/** Preserve the public gallery shape and order. The filename is the immutable renderer ID. */
export interface SimInfo { name: string; title: string; topic: TopicId; tryIt: string; notice: string }
const text = z.string().regex(/\S/);
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const version = z.literal(1);
const filters = z.enum(filterNames);
const file = z.strictObject({
  version, title: text, topic: z.enum(ALL_TOPICS.map((t) => t.id)), tryIt: text, notice: text,
  presets: z.array(z.strictObject({
    id, label: text, props: z.record(z.string(), z.unknown()).optional(),
    // Sveltia omits empty optional lists on save. Persist "hide all" independently.
    hide: z.array(filters).optional(),
  })).optional(),
});

export function parseSimulation(name: SimName, data: unknown) {
  const { presets = [], ...metadata } = file.parse(data);
  const seen = new Set<string>();
  return { ...metadata, presets: presets.map(({ id, label, props = {}, hide = [] }) => {
    if (seen.has(id)) throw new Error(`Duplicate simulation preset ${name}/${id}`);
    seen.add(id);
    const settings = SIM_OPTIONS[name].parse(props);
    for (const key of hide) {
      if (settings[key]?.length) throw new Error(`${name}/${id}: cannot hide and select ${key}`);
      settings[key] = [];
    }
    return { id, label, props: settings };
  }) };
}

const files = import.meta.glob('../../data/simulations/*.json', { eager: true, import: 'default' });
export const simulations = simNames.map((name) => {
  const path = `../../data/simulations/${name}.json`;
  try {
    return { name, ...parseSimulation(name, files[path]) };
  } catch (error) {
    throw new Error(`${path}: ${error}`, { cause: error });
  }
});
if (Object.keys(files).length !== simulations.length) throw new Error('Unregistered simulation file in src/data/simulations');

export const SIMS: SimInfo[] = simulations.map(({ name, title, topic, tryIt, notice }) => ({ name, title, topic, tryIt, notice }));

/** MDX can supply typed props directly. The rich-text editor uses simple literal attributes
 * and named presets for structured values. Overrides replace whole properties, including []. */
const embed = z.looseObject({
  name: simName, version: z.union([version, z.literal('1')]).default(1), preset: z.string().min(1).optional(),
  props: z.record(z.string(), z.unknown()).optional(),
});
type ResolvedSimulation = { [N in SimName]: { name: N; version: 1; props: SimProps<N> } }[SimName];
export function resolveSimulation(input: unknown): ResolvedSimulation {
  const { name, version, preset, props = {}, ...inline } = embed.parse(input);
  const base = simulations.find((s) => s.name === name)!.presets.find((p) => p.id === preset || name + '/' + p.id === preset);
  if (preset && !base) throw new Error(`Unknown simulation preset ${name}/${preset}`);
  for (const key of filterNames) {
    const value = inline[key];
    if (typeof value !== 'string') continue;
    const items = value === 'none' ? [] : value.split(',').map((s) => s.trim());
    inline[key] = key === 'lines' || key === 'tasks' ? items.map(Number) : items;
  }
  // The schema is looked up by the same discriminant Astro uses for static island dispatch.
  return { name, version: Number(version), props: SIM_OPTIONS[name].parse({ ...base?.props, ...props, ...inline }) } as ResolvedSimulation;
}
