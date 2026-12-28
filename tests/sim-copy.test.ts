import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { expect, it } from 'vitest';
import { entryErrors } from '../src/cms/entry-errors';
import { simCopyCollections, simCopyErrors } from '../src/cms/sim-copy';
import { fillSim } from '../src/data/sim-copy/fill';
import { slots } from '../src/data/sim-copy/schema';
import example from '../src/data/sim-copy/GeometricSpiral.json';
import question from '../src/data/sim-copy/MirrorLab.json';

type Control = { name: string; widget: string; fields?: Control[] };
function checkFields(data: object, fields: Control[], prefix: string, messages: Map<string, number>) {
  for (const [name, value] of Object.entries(data)) {
    const field = fields.find(f => f.name === name);
    const path = prefix + '.' + name;
    if (!field) throw new Error('No control for ' + path);
    if (typeof value === 'string') {
      if (field.widget !== 'text') throw new Error('Missing text field for ' + path);
      const tokens = slots(value);
      const expected = tokens.map((_, i) => '[[' + (i + 1) + ']]');
      if (expected.sort().join() !== tokens.sort().join()) throw new Error('Invalid placeholders in ' + path);
      messages.set(path, tokens.length);
    } else checkFields(value, field.fields ?? [], path, messages);
  }
}

/** Extract the renderer's contract independently from its JSON. This catches
 * missing fields and stale live values even after an out-of-editor file edit. */
function checkRenderer(path: string, messages: Map<string, number>, used: Set<string>) {
  const raw = readFileSync(path, 'utf8');
  const file = ts.createSourceFile(path, raw, ts.ScriptTarget.Latest, true);
  const sim = raw.match(/import wording from '[^']+\/sim-copy\/(\w+)\.json'/)?.[1];
  if (!sim) return;
  function visit(node: ts.Node) {
    if (ts.isPropertyAccessExpression(node) && !ts.isPropertyAccessExpression(node.parent)) {
      const key = node.getText(file);
      if (key.startsWith('wording.')) {
        const ref = sim + key.slice('wording'.length);
        let parent = node.parent;
        while (ts.isConditionalExpression(parent)) parent = parent.parent;
        const count = ts.isCallExpression(parent) && parent.expression.getText(file) === 'fillSim'
          && parent.arguments[0]!.getStart() <= node.getStart() && parent.arguments[0]!.end >= node.end ? parent.arguments.length - 1 : 0;
        if (messages.get(ref) !== count) throw new Error(ref + ' should have ' + count + ' placeholders');
        used.add(ref);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(file);
}

it('covers all simulation wording, feedback, labels and live substitutions in both directions', () => {
  const forms = simCopyCollections({})[0]!;
  if (!('files' in forms)) throw new Error('Expected file forms');
  const messages = new Map<string, number>();
  for (const form of forms.files) {
    const data = JSON.parse(readFileSync(form.file, 'utf8'));
    expect(entryErrors(data, 'sim-copy', '', form.name), form.file).toEqual({});
    checkFields(data, form.fields as Control[], form.name, messages);
  }
  const used = new Set<string>();
  const sims = readdirSync('src/components/sims', { recursive: true, encoding: 'utf8' })
    .filter(path => /\.tsx?$/.test(path)).map(path => join('src/components/sims', path));
  for (const path of [...sims, 'src/lib/plot/ui.tsx', 'src/lib/plot/loci.ts', 'src/data/topics/g10-extremum/scenes.ts'])
    checkRenderer(path, messages, used);
  expect([...messages.keys()].filter(key => !used.has(key))).toEqual([]);
});

it('keeps the simulation state and mathematical notation independent of edited prose', () => {
  const change = structuredClone(example);
  change.tasks.item2.ask += ' בדקו שוב.';
  change.readouts.line3 = '[[2]] ואחריו [[1]]';
  expect(simCopyErrors('sim-copy', change, 'GeometricSpiral')).toEqual([]);
  expect(fillSim(change.readouts.line3, '$1', '[[1]]')).toBe('[[1]] ואחריו $1');
  change.readouts.line3 = '[[1]]';
  expect(simCopyErrors('sim-copy', change, 'GeometricSpiral')).not.toEqual([]);
  expect(simCopyErrors('sim-copy', { ...example, tasks: {} }, 'GeometricSpiral')).not.toEqual([]);
  const options = structuredClone(question);
  options.answers.even = options.answers.odd;
  expect(simCopyErrors('sim-copy', options, 'MirrorLab')).not.toEqual([]);
});
