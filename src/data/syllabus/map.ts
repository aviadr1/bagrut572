import * as z from 'zod/mini';
import { courseById } from '../courses.ts';
import { courseId, text, topicId } from './schema.ts';
import data from './map.json' with { type: 'json' };

// Coordinates use the SVG viewBox in map.astro. The renderer owns the shapes and progress rings.
const x = z.int().check(z.gte(0), z.lte(920)), y = z.int().check(z.gte(0), z.lte(580));
const labelPosition = { lx: x, ly: y, anchor: z.enum(['middle', 'start', 'end']) };
const zone = z.strictObject({
  x, y, width: x.check(z.gt(0)), height: y.check(z.gt(0)), ...labelPosition, label: text,
}).check(z.refine(z => z.x + z.width <= 920 && z.y + z.height <= 580, 'Area outside the map'));
const node = z.strictObject({ topic: topicId, x, y, lines: z.array(text).check(z.minLength(1)) });
const edge = z.strictObject({
  id: z.string().check(z.regex(/^[a-z0-9-]+$/)),
  from: topicId, to: topicId, bidirectional: z.boolean(),
  label: text, x1: x, y1: y, x2: x, y2: y, ...labelPosition,
});

export const mapSchema = z.strictObject({
  version: z.literal(1), course: courseId, title: text, description: text, intro: text, ariaLabel: text,
  zones: z.array(zone), nodes: z.array(node), edges: z.array(edge),
}).check(z.superRefine(({ course, nodes, edges }, ctx) => {
  const members = courseById(course)!.groups.flatMap(g => g.topics);
  const ids = new Set(nodes.map(n => n.topic));
  if (ids.size !== nodes.length || ids.size !== members.length || members.some(t => !ids.has(t))) {
    ctx.addIssue({ code: 'custom', path: ['nodes'], message: 'Place each course topic exactly once' });
  }
  const seen = new Set<string>();
  edges.forEach((e, i) => {
    if (!ids.has(e.from) || !ids.has(e.to) || e.from === e.to || seen.has(e.id)) {
      ctx.addIssue({ code: 'custom', path: ['edges', i], message: 'Each link needs a unique ID and two distinct map topics' });
    }
    seen.add(e.id);
  });
}));

export const topicMap = mapSchema.parse(data);
