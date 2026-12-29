import { existsSync } from 'node:fs';
import katex from 'katex';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SCENES, asWidget } from '../src/data/topics/g10-extremum/scenes';
import type { Figure, Guided, Mark, Option, SmallQuestion, State, Step, Widget } from '../src/data/interactive/types';
import { checkAnswer } from '../src/lib/answers';
import { GUIDED_IDS, hasGuided, loadGuided } from '../src/lib/interactive';
import { dragPoint, dragTo, fillBlanks, firstMisplaced, initial, judgeInput, shuffled, snapTo } from '../src/lib/interactive-logic';
import { GUIDED_KEY, getGuided, isGuidedDone, saveGuided } from '../src/lib/interactive-progress';

const MATH = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
/** Problems of one text: broken formulas, Hebrew inside a formula, leftover signs. */
function textProblems(t: string): string[] {
  const out: string[] = [];
  if (!t.trim()) return ['empty text'];
  for (const m of t.matchAll(MATH)) {
    const tex = m[1] ?? m[2];
    try { katex.renderToString(tex, { strict: false }); } catch { out.push(`formula does not parse: ${tex}`); }
    if (/[א-ת]/.test(tex.replace(/\\text\{[^}]*\}/g, ''))) out.push(`Hebrew inside a formula: ${tex}`);
  }
  const rest = t.replace(MATH, '');
  if (rest.includes('$')) out.push(`unbalanced $: ${t}`);
  if (/\\[a-z]|\\u05/i.test(rest)) out.push(`LaTeX outside $...$: ${t}`);
  if (/NaN|undefined|Infinity/.test(t)) out.push(`bad value: ${t}`);
  return out;
}
const marksOk = (list: Mark[]) => list.length > 0 && list.every((k) => Object.entries(k).every(([key, v]) =>
  typeof v === 'number' ? Number.isFinite(v) : Array.isArray(v) && key !== 'label' ? (v as unknown[]).flat().every((n) => Number.isFinite(n)) : true));

/** Points that look draggable but change nothing wherever they are dragged. */
const deadPoints = (w: Widget): string[] => (w.drag ?? []).filter((d) => {
  const s = initial(w.params), [[x0, x1], [y0, y1]] = [w.x, w.y ?? [-10, 10]];
  return ![0, 0.3, 0.7, 1].some((u) => [0, 0.3, 0.7, 1].some((v) => JSON.stringify(dragTo(d, w.params, s, x0 + u * (x1 - x0), y0 + v * (y1 - y0))) !== JSON.stringify(s)));
}).map((d) => d.name);

function problems(id: string, g: Guided): string[] {
  const out: string[] = [];
  const say = (where: string, p: string) => out.push(`${id} ${where}: ${p}`);
  const text = (where: string, t: string, max = 320) => { textProblems(t).forEach((p) => say(where, p)); if (t.replace(MATH, 'xxxx').length > max) say(where, `longer than ${max} characters`); };
  const options = (where: string, list: Option[]) => {
    if (list.length < 2) say(where, 'fewer than 2 options');
    if (list.filter((o) => o.ok).length !== 1) say(where, 'needs exactly one ok option');
    if (new Set(list.map((o) => o.text)).size !== list.length) say(where, 'two options are the same');
    list.forEach((o) => { text(where, o.text, 160); text(`${where} reaction`, o.say); });
  };
  const small = (where: string, q: SmallQuestion) => { text(where, q.ask); options(where, q.options); };
  const figure = (where: string, f: Figure) => { if (!f.label.trim()) say(where, 'figure without a label'); if (!marksOk(f.draw)) say(where, 'figure draws bad numbers'); };

  if (!existsSync(`src/content/lessons/${id}.mdx`)) say('', 'no such unit');
  if (g.goal.includes('$')) say('goal', 'plain text only');
  text('goal', g.goal, 120);
  if (g.minutes < 3 || g.minutes > 9) say('', 'minutes should be 3 to 9');
  if (g.steps.length < 6 || g.steps.length > 12) say('', '6 to 12 steps');
  if (g.takeaways.length < 1 || g.takeaways.length > 3) say('', '1 to 3 takeaways');
  g.takeaways.forEach((t) => text('takeaway', t, 200));
  if (g.steps.filter((s) => s.kind === 'explain').length > 2) say('', 'more than 2 explain steps');
  if (new Set(g.steps.map((s) => s.kind)).size < 4) say('', 'use at least 4 kinds of steps');
  if (g.steps.at(-1)!.kind !== 'recap') say('', 'the last step should be a recap');

  if (g.lab) {
    const { widget, title, text: prompt, help, done } = g.lab;
    [title, prompt, help.nudge, done].forEach(t => text('lab', t));
    const start = initial(widget.params);
    if (g.lab.goal(start)) say('lab', 'already solved on load');
    if (!marksOk(widget.draw(start))) say('lab', 'invalid figure');
    widget.read?.(start).forEach(t => text('lab reading', t));
    deadPoints(widget).forEach(name => say('lab', 'inactive handle ' + name));
  }
  g.steps.forEach((s: Step, i) => {
    const at = `step ${i + 1} (${s.kind})`;
    text(at, s.title, 70); text(at, s.text, 420);
    if (s.figure) figure(at, s.figure);
    if ('help' in s) { text(`${at} nudge`, s.help.nudge); text(`${at} explain`, s.help.explain, 420); text(`${at} done`, s.done, 420); if (s.help.sub) small(`${at} sub`, s.help.sub); }
    switch (s.kind) {
      case 'predict': if (s.options.length < 2) say(at, 'fewer than 2 options'); s.options.forEach((o) => { text(at, o.text, 160); text(`${at} reaction`, o.say); }); text(at, s.reveal, 420); if (s.revealFigure) figure(at, s.revealFigure); break;
      case 'choice': options(at, s.options); break;
      case 'input': {
        text(at, `$${s.before ?? ''}${s.answer.display}$`);
        if (judgeInput(s.answer.display, s).status !== 'correct') say(at, `the parser does not accept the display answer: ${s.answer.display}`);
        if (!s.wrong.length) say(at, 'no reactions to typical wrong values');
        s.wrong.forEach((w) => {
          text(`${at} reaction`, w.say);
          if ((typeof w.value === 'number') !== (s.answer.kind === 'number')) return say(at, 'a wrong value has a different kind than the answer');
          const raw = typeof w.value === 'number' ? w.value.toFixed(12) : `(${w.value[0].toFixed(12)})+(${w.value[1].toFixed(12)})i`;
          const v = judgeInput(raw, s);
          if (v.status !== 'wrong' || v.say !== w.say) say(at, `reaction is never reached for ${w.value}`);
        });
        break;
      }
      case 'blanks': {
        const all = s.lines.join('\n'), used = [...all.matchAll(/\[\[(\d+)\]\]/g)].map((m) => Number(m[1]));
        s.blanks.forEach((b, k) => {
          if (!used.includes(k + 1)) say(at, `[[${k + 1}]] is not in the lines`);
          if (!b.others.length) say(at, `blank ${k + 1} has no other tiles`);
          if (new Set([b.answer, ...b.others.map((o) => o.tex)]).size !== b.others.length + 1) say(at, `blank ${k + 1} has equal tiles`);
          text(at, `$${b.answer}$`); b.others.forEach((o) => { text(at, `$${o.tex}$`); text(`${at} reaction`, o.say); });
        });
        if (used.some((k) => k < 1 || k > s.blanks.length)) say(at, 'a [[k]] without a blank');
        for (let k = 0; k <= s.blanks.length; k++) s.lines.forEach((l) => text(at, fillBlanks(l, s.blanks.slice(0, k).map((b) => b.answer), k)));
        break;
      }
      case 'order': if (s.lines.length < 3) say(at, 'fewer than 3 lines'); if (new Set(s.lines.map((l) => l.text)).size !== s.lines.length) say(at, 'two equal lines'); s.lines.forEach((l) => { text(at, l.text, 160); text(`${at} why`, l.why); }); break;
      case 'find': if (s.lines.filter((l) => l.wrong).length !== 1) say(at, 'needs exactly one wrong line'); s.lines.forEach((l) => { text(at, l.text, 200); text(`${at} reaction`, l.say); }); break;
      case 'match': {
        if (s.pairs.length < 3) say(at, 'fewer than 3 pairs');
        if (new Set(s.pairs.map((p) => p.right)).size !== s.pairs.length) say(at, 'two equal right sides');
        s.pairs.forEach((p) => { if (typeof p.left === 'string') text(at, p.left, 160); else figure(at, p.left); text(at, p.right, 160); text(`${at} hint`, p.hint); });
        break;
      }
      case 'manipulate': {
        const w = s.widget, start = initial(w.params);
        if (s.goal(start)) say(at, 'the goal is already reached at the start');
        if (!s.goal(s.solution)) say(at, 'solution does not reach the goal');
        if (!w.label.trim()) say(at, 'widget without a label');
        for (const p of w.params) {
          text(at, p.label, 80);
          const v = s.solution[p.id];
          if (v === undefined || snapTo(p, v) !== v) say(at, `solution.${p.id} is not on the slider`);
          if (snapTo(p, p.init) !== p.init) say(at, `init of ${p.id} is not on the slider`);
          if (p.slider === false && !w.drag?.some((d) => [d.x, d.y, d.r, d.deg].includes(p.id))) say(at, `nothing changes ${p.id}`);
        }
        const states: State[] = [start, s.solution, ...w.params.flatMap((p) => [p.min, p.max].map((v) => ({ ...start, [p.id]: v })))];
        for (const st of states) {
          if (!marksOk(w.draw(st))) say(at, `bad numbers in the picture at ${JSON.stringify(st)}`);
          w.read?.(st).forEach((t) => text(`${at} read`, t));
          w.params.forEach((p) => p.show && text(at, `$${p.show(st[p.id], st)}$`));
          w.drag?.forEach((d) => { if (!dragPoint(d, st).every(Number.isFinite)) say(at, `handle ${d.name} has no place`); });
        }
        deadPoints(w).forEach((n) => say(at, `dragging ${n} changes nothing`));
        if (!s.near.length) say(at, 'no reactions to near misses');
        s.near.forEach((n) => text(`${at} reaction`, n.say));
        break;
      }
      case 'recap': if (s.points.length < 2) say(at, 'fewer than 2 points'); s.points.forEach((t) => text(at, t)); text(at, s.model, 600); break;
    }
  });
  return out;
}

describe('guided lessons', () => {
  it('there are some, and the lookup works', async () => {
    expect(GUIDED_IDS.length).toBeGreaterThan(0);
    expect(hasGuided(GUIDED_IDS[0])).toBe(true);
    expect(hasGuided('no/such/unit')).toBe(false);
    expect(await loadGuided('no/such/unit')).toBeNull();
  });
  it.each(GUIDED_IDS)('%s', async (id) => expect(problems(id, (await loadGuided(id))!)).toEqual([]));
});

describe('player rules', () => {
  it('shuffles the same way every time and never keeps the order', () => {
    for (let n = 2; n < 7; n++) for (let k = 0; k < 30; k++) {
      const o = shuffled(n, `s${k}`);
      expect(o).toEqual(shuffled(n, `s${k}`));
      expect([...o].sort()).toEqual(Array.from({ length: n }, (_, i) => i));
      expect(firstMisplaced(o)).toBeGreaterThanOrEqual(0);
    }
    expect(new Set(Array.from({ length: 30 }, (_, k) => shuffled(3, `u#${k}`)[0])).size).toBe(3);
  });
  it('snaps and drags', () => {
    const r = { id: 'r', label: 'r', min: 0, max: 3, step: 0.5, init: 1 }, t = { id: 't', label: 't', min: 0, max: 355, step: 5, init: 0 };
    expect(snapTo(r, 1.3)).toBe(1.5);
    expect(snapTo(r, 99)).toBe(3);
    expect(dragTo({ name: 'z', r: 'r', deg: 't' }, [r, t], { r: 1, t: 0 }, 0, -2)).toEqual({ r: 2, t: 270 });
    expect(dragTo({ name: 'p', x: 'r', y: 7 }, [r], { r: 1 }, 2.6, 0)).toEqual({ r: 2.5 });
  });
  it('drags a point whose place is computed from the parameter', () => {
    const x = { id: 'x', label: 'x', min: 0, max: 20, step: 0.5, init: 3 }, d = { name: 'half', x: (s: State) => s.x / 2, set: (px: number) => ({ x: 2 * Math.abs(px) }) };
    expect(dragTo(d, [x], { x: 3 }, 4, 1)).toEqual({ x: 8 });
    expect(dragPoint(d, { x: 8 })).toEqual([4, 0]);
  });
  it.each(Object.entries(SCENES))('every point of the extremum scene %s can be dragged', (_, scene) => expect(deadPoints(asWidget(scene))).toEqual([]));
  it('fills blanks in order', () => {
    expect(fillBlanks('$[[1]]+[[2]]$', ['x'], 1)).toContain('\\color{green}x');
    expect(checkAnswer('1/2', { kind: 'number', value: 0.5, display: '' }).status).toBe('correct');
  });
});

describe('guided progress', () => {
  const map = new Map<string, string>();
  let full = false;
  const localStorage = { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => { if (full) throw new Error('quota'); map.set(k, v); } };
  beforeEach(() => { map.clear(); full = false; vi.stubGlobal('localStorage', localStorage); vi.stubGlobal('window', Object.assign(new EventTarget(), { localStorage })); });
  afterEach(() => vi.unstubAllGlobals());
  it('remembers the place and the first completion', () => {
    saveGuided('a/b/c', { at: 3 });
    expect(getGuided('a/b/c').at).toBe(3);
    expect(isGuidedDone('a/b/c')).toBe(false);
    saveGuided('a/b/c', { at: 9, done: 5 }); saveGuided('a/b/c', { at: 0 });
    expect(isGuidedDone('a/b/c')).toBe(true);
  });
  it('survives damaged and full storage', () => {
    map.set(GUIDED_KEY, '{"a/b/c":{"at":"x"},"d":7}');
    expect(getGuided('a/b/c').at).toBe(0);
    map.set(GUIDED_KEY, 'not json');
    expect(getGuided('a/b/c').at).toBe(0);
    full = true; saveGuided('a/b/c', { at: 2 });
    expect(getGuided('a/b/c').at).toBe(2);
    full = false; saveGuided('a/b/c', { at: 0 });
  });
});
