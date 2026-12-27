/** Pure rules of the guided lesson player, shared by the player and the tests. */
import type { Drag, Param, State, Step } from '../data/interactive/types';
import { checkAnswer } from './answers';

/** Deterministic shuffle of 0..n-1. Never returns the original order when n > 1. */
export function shuffled(n: number, seed: string): number[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const out = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9;
    const j = ((h ^ (h >>> 13)) >>> 0) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (n > 1 && out.every((v, i) => v === i)) out.push(out.shift()!);
  return out;
}

export interface Verdict { status: 'correct' | 'wrong' | 'unparseable'; say: string }
export function judgeInput(raw: string, step: Extract<Step, { kind: 'input' }>): Verdict {
  const r = checkAnswer(raw, step.answer);
  if (r.status === 'correct' || r.status === 'unparseable') return { status: r.status, say: r.status === 'correct' ? '' : r.message };
  const tol = step.answer.tol;
  const known = step.wrong.find((w) => checkAnswer(raw, typeof w.value === 'number' ? { kind: 'number', value: w.value, tol, display: '' } : { kind: 'complex', re: w.value[0], im: w.value[1], tol, display: '' }).status === 'correct');
  return { status: 'wrong', say: known?.say ?? (r.status === 'near' ? r.message : '') };
}

export const initial = (params: Param[]): State => Object.fromEntries(params.map((p) => [p.id, p.init]));
/** Nearest allowed value of a parameter. */
export function snapTo(p: Param, v: number): number {
  const k = Math.round((Math.min(p.max, Math.max(p.min, v)) - p.min) / p.step);
  return Number(Math.min(p.max, p.min + k * p.step).toFixed(8));
}
const value = (v: Drag['x'], s: State) => (typeof v === 'string' ? s[v] : typeof v === 'function' ? v(s) : v ?? 0);
export function dragPoint(d: Drag, s: State): [number, number] {
  if (d.r === undefined) return [value(d.x, s), value(d.y, s)];
  const r = value(d.r, s), t = (value(d.deg, s) * Math.PI) / 180, [cx, cy] = d.around ?? [0, 0];
  return [cx + r * Math.cos(t), cy + r * Math.sin(t)];
}
export function dragTo(d: Drag, params: Param[], s: State, x: number, y: number): State {
  const out = { ...s };
  if (d.set) { for (const [id, v] of Object.entries(d.set(x, y))) out[id] = snapTo(params.find((q) => q.id === id)!, v); return out; }
  const put = (key: Drag['x'], v: number) => { const p = typeof key === 'string' && params.find((q) => q.id === key); if (p) out[p.id] = snapTo(p, v); };
  if (d.r === undefined) { put(d.x, x); put(d.y, y); return out; }
  const [cx, cy] = d.around ?? [0, 0];
  put(d.r, Math.hypot(x - cx, y - cy));
  const p = params.find((q) => q.id === d.deg);
  if (p && Math.hypot(x - cx, y - cy) > 1e-6) {
    const t = (Math.atan2(y - cy, x - cx) * 180) / Math.PI;
    // The same direction as an angle inside the range, as close as possible to the current one.
    const all = [-720, -360, 0, 360, 720].map((k) => t + k).filter((v) => v >= p.min - p.step / 2 && v <= p.max + p.step / 2);
    put(d.deg, all.length ? all.reduce((a, b) => (Math.abs(b - s[p.id]) < Math.abs(a - s[p.id]) ? b : a)) : s[p.id]);
  }
  return out;
}
/** First position that differs from the right order, or -1. `order` holds original line numbers. */
export const firstMisplaced = (order: number[]): number => order.findIndex((v, i) => v !== i);
/** Puts values (or a box) where [[k]] stands. `now` is the blank being filled. Colours are mapped to CSS variables in guided.css. */
export const fillBlanks = (line: string, filled: string[], now: number): string =>
  line.replace(/\[\[(\d+)\]\]/g, (_, k) => {
    const i = Number(k) - 1;
    return i < filled.length ? `{\\color{green}${filled[i]}}` : i === now ? '{\\color{orange}\\boxed{\\,?\\,}}' : '\\boxed{\\phantom{?}}';
  });
