import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BLOCKS } from '../src/cms/components';
import { documentTree } from '../src/cms/documents';
import { inspectMdx, mdxErrors } from '../src/cms/mdx-guard';

const errors = (text: string) => mdxErrors(documentTree(text).tree);

describe('MDX save guard', () => {
  it('checks the reviewed inventory against every document without updating the allowlist', () => {
    const report = execFileSync(process.execPath, ['scripts/audit/mdx-guard.mjs'], { encoding: 'utf8' });
    expect(report).toContain('grants');
  }, 60000);
  it('accepts CMS templates and aliases while retaining an exact import registry', () => {
    for (const name of Object.keys(BLOCKS)) {
      const header = "import " + name + " from '~/components/lesson/" + name + ".astro';";
      expect(errors(header + '\n\n<' + name + ' title="בדיקה">\n\n$x$\n\n</' + name + '>')).toEqual([]);
    }
    expect(errors("import Sim from '~/components/Sim.astro';\n\n<Sim name=\"GaussPlane\" />")).toEqual([]);
    expect(errors("import Example from '../../../../components/lesson/Example.astro';\n\n<Example />")).toEqual([]);
  });
  it('allows new local data, numbers, strings, nested arrays, negative coordinates and boolean options without grants', () => {
    const body = `export const data = [{ label: 'א', x: -1.25, values: [true, false, [0, -4]], option: { a: 'ב' } }];

<FnPlot points={data} width={340} height={200} axes={false} alt="גרף" />

[מקור](https://example.org/path) [עמוד](/local) ![שרטוט](/diagram.png)`;
    expect(errors(body)).toEqual([]);
    expect(inspectMdx(documentTree(body).tree).exceptions).toEqual([]);
  });
  it('leaves authored fields editable beside an approved function and rejects changed code, receiver or prop', () => {
    const old = readFileSync('src/content/formulas/area-between.mdx', 'utf8').replaceAll('\r\n', '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
    const revised = old.replace('color: 3', 'color: 2').replace('הישר', 'הקו הישר');
    expect(errors(revised)).toEqual([]);
    expect(errors(revised.replace('Math.pow(x, 2.2)', 'Math.pow(x, 2.125)'))).not.toEqual([]);
    expect(errors('<FnPlot curves={[{f: (x) => Math.pow(x, 2.2)}]} />')).toEqual([]);
    expect(errors('<FnPlot title={[{f: (x) => Math.pow(x, 2.2)}]} />')).not.toEqual([]);
    expect(errors('<Solid curves={[{f: (x) => Math.pow(x, 2.2)}]} />')).not.toEqual([]);
  });
  it('keeps chart labels and arrays editable while checking helper bindings and nested arguments', () => {
    const chart = `import Figure from '~/components/practice/Figure';
import { rects } from '~/data/topics/g10-algebra/draw';

<Figure figure={rects('המלבן', [0, 5], [-1, 3], [{x: 1, y: 0, label: 'שטח'}])} />`;
    expect(errors(chart)).toEqual([]);
    expect(errors(chart.replace('המלבן', 'מלבן חדש').replace('x: 1', 'x: 2'))).toEqual([]);
    expect(errors(chart.replace('x: 1', 'x: other()'))).not.toEqual([]);
    expect(errors(chart.replace('rects(', 'other('))).not.toEqual([]);
    expect(errors(chart.replace('g10-algebra/draw', 'g10-statistics/charts'))).not.toEqual([]);
  });
  it('requires the original reviewed export, including its binding name and operators', () => {
    const original = 'export const left = (t) => 1000 * Math.exp(-t / 10);';
    expect(errors(original)).toEqual([]);
    expect(errors(original.replace('left', 'notLeft'))).not.toEqual([]);
    expect(errors(original.replace('1000', '8'))).not.toEqual([]);
  });
  it.each([
    "import Evil from '~/components/Evil.astro';",
    "import Sim from '~/components/lesson/Example.astro';",
    "import fs from 'node:fs';", "import 'module';",
    "import * as data from '~/data/topics/g10-functions/graphs';",
    "import { line as other } from '~/data/topics/g10-algebra/draw';",
    'export const a = 2, b = unknown();', 'export let mutable = 2;',
    'export const Math = {};', 'export const x = { get y() { return 1; } };',
    'export const x = { ["danger"]: 1 };', 'export const x = { __proto__: {} };',
    '<Unknown />', '<script>alert(1)</script>', '<svg><script /></svg>',
    '<div onClick="handler" />', '<div ONLOAD="handler" />', '<div set:html="text" />',
    '<div dangerouslySetInnerHTML={{__html:"x"}} />', '<div {...props} />',
    '<FnPlot points={[{ x: unknown() }]} />', '<FnPlot points={[{onClick: "run"}]} />',
    '<FnPlot curves={[{f: x => unknown(x)}]} />', '{unknown()}', '{import("module")}',
    '<div style="background:url(https://example.org)" />', '<style>{"p {color:black}"}</style>',
    '[x](javascript:alert)', '[x](jav&#x61;script:alert)', '![x](data:text/html,test)',
    '[x][ref]\n\n[ref]: vbscript:alert', '<div title="java&#x09;script:alert" />',
    '<FnPlot alt={"data:text/html,test"} />',
  ])('rejects unreviewed input %s', body => expect(errors(body)).not.toEqual([]));
});
