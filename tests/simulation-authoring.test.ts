import { globSync, readFileSync } from 'node:fs';
import { createProcessor } from '@mdx-js/mdx';
import { visit } from 'unist-util-visit';
import remarkMath from 'remark-math';
import { describe, expect, it } from 'vitest';
import { simComponent } from '../src/cms/components';
import { simCollections } from '../src/cms/simulations';
import { parseSimulation, resolveSimulation, SIMS } from '../src/lib/plot/registry';
import { simNames } from '../src/lib/plot/simulation-options';

describe('simulation authoring', () => {
  it('offers the entire gallery in order, with editable metadata and renderer-specific fields', () => {
    const names = SIMS.map((s) => s.name);
    expect(names).toEqual(simNames);
    expect(names).toHaveLength(51);
    expect(simComponent(names)).toMatchObject({ fields: expect.arrayContaining([
      { name: 'name', label: 'איזו סימולציה', widget: 'select', options: SIMS.map(({ name, title }) => ({ value: name, label: title })) },
    ]) });
    const collection = simCollections({})[0]!;
    if (!('files' in collection)) throw new Error('missing simulation files');
    expect(collection.files.map((f) => f.name)).toEqual(names);
    for (const f of collection.files) {
      const data = JSON.parse(readFileSync(f.file, 'utf8'));
      expect(data).toMatchObject({ title: SIMS.find((s) => s.name === f.name)!.title, version: 1 });
      expect(f.fields).toContainEqual(expect.objectContaining({ name: 'presets', widget: 'list' }));
      expect(resolveSimulation({ name: f.name }).props).toEqual({});
    }
  });

  it('preserves the empty props and difference mode of the grade 9 area lessons', () => {
    const name = 'SquareAreaLab';
    expect(resolveSimulation({ name, preset: 'SquareAreaLab/g9-algebra-01-short-and-equations-01-expand-and-short' }).props).toStrictEqual({});
    expect(resolveSimulation({ name, preset: 'SquareAreaLab/g9-algebra-02-factoring-02-short-formulas' }).props).toStrictEqual({ show: 'diff' });
    expect(() => resolveSimulation({ name, show: 'product' })).toThrow();
  });

  it('uses distinct fields for polar coordinates and rejects malformed or conflicting presets', () => {
    const collection = simCollections({})[0]!;
    if (!('files' in collection)) throw new Error('missing simulation files');
    const entry = collection.files.find((f) => f.name === 'ComplexSumPath')!;
    const polar = expect.objectContaining({ name: 'initialQ', widget: 'object', fields: [
      expect.objectContaining({ name: 'r', widget: 'number', value_type: 'float' }),
      expect.objectContaining({ name: 'deg', widget: 'number', value_type: 'float' }),
    ] });
    const props = expect.objectContaining({ name: 'props', fields: expect.arrayContaining([polar]) });
    expect(entry.fields).toContainEqual(expect.objectContaining({ name: 'presets', fields: expect.arrayContaining([props]) }));
    const data = JSON.parse(readFileSync(entry.file, 'utf8'));
    const preset = data.presets[0];
    expect(() => parseSimulation('ComplexSumPath', { ...data, version: 2 })).toThrow();
    expect(() => parseSimulation('ComplexSumPath', { ...data, presets: [preset, preset] })).toThrow(/Duplicate/);
    const bad = { ...preset, props: { controls: ['n'] }, hide: ['controls'] };
    expect(() => parseSimulation('ComplexSumPath', { ...data, presets: [bad] })).toThrow(/cannot hide/);
  });

  it('keeps polar values, defaults, explicit empties, zero, false, tasks and labels', () => {
    const { props } = resolveSimulation({
      name: 'ComplexSumPath', version: '1', preset: 'ComplexSumPath/infinite',
      props: { initialA: { x: 1, y: 0 }, showCentre: false }, controls: 'none', lines: '1, 4', tasks: [],
    });
    expect(props).toStrictEqual({
      initialQ: { r: 0.75, deg: 60 }, initialN: 12, initialA: { x: 1, y: 0 }, showCentre: false,
      controls: [], lines: [1, 4], tasks: [],
    });
    const names = { A: 'א', notA: 'ב', B: 'ג', notB: 'ד', unit: 'כדור' };
    expect(resolveSimulation({ name: 'TreeFlow', names, initialBack: false, initialA: 0 }).props)
      .toStrictEqual({ names, initialBack: false, initialA: 0 });
    expect(resolveSimulation({ name: 'GrowthDecay', preset: 'model', initialRate: 0 }).props)
      .toStrictEqual({ show: 'model', initialM: 40, initialRate: 0 });
    const data = JSON.parse(readFileSync('src/data/simulations/GrowthDecay.json', 'utf8'));
    data.presets[0].hide = ['controls', 'tasks', 'lines', 'move'];
    expect(parseSimulation('GrowthDecay', data).presets[0]!.props).toMatchObject({ controls: [], tasks: [], lines: [], move: [] });
  });

  it.each([
    { name: 'NoSuchSim' }, { name: 'GrowthDecay', version: 2 }, { name: 'GrowthDecay', preset: 'ComplexSumPath/infinite' },
    { name: 'GrowthDecay', initialQ: 1 }, { name: 'GrowthDecay', controls: ['unknown'] }, { name: 'GraphMover', tasks: [0] },
    { name: 'ComplexSumPath', initialQ: { r: 1, angle: 45 } }, { name: 'ComplexSumPath', initialN: 1e9 },
    { name: 'TreeFlow', names: { A: 'א' } }, { name: 'GaussPlane', showInv: 'false' },
  ])('rejects invalid data %j', (data) => expect(() => resolveSimulation(data)).toThrow());

  it('resolves every lesson embed through the typed CMS preset for its renderer', () => {
    const parser = createProcessor({ remarkPlugins: [remarkMath] });
    let count = 0;
    for (const path of globSync('src/content/lessons/**/*.mdx')) {
      const body = readFileSync(path, 'utf8').replaceAll('\r\n', '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
      if (!body.includes('<Sim ') && !body.includes('/sims/')) continue;
      visit(parser.parse(body), node => {
        if (node.type !== 'mdxJsxFlowElement' && node.type !== 'mdxJsxTextElement') return;
        expect(simNames.includes(node.name as typeof simNames[number]), path).toBe(false);
        if (node.name !== 'Sim') return;
        const input: Record<string, string> = {};
        for (const attr of node.attributes) {
          if (attr.type !== 'mdxJsxAttribute' || typeof attr.value !== 'string') throw new Error(path);
          input[attr.name] = attr.value;
        }
        expect(resolveSimulation(input).name, path).toBe(input.name);
        count++;
      });
    }
    expect(count).toBeGreaterThanOrEqual(165);
  });
});
