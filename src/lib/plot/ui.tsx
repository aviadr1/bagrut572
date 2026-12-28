import { Children, isValidElement, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import RawMath from '../../components/MathText';
import { EmbedCtx, useEmbed, useShown, type Embed } from './embed';
import { C, Dot, Handle, Plot, Ring, Seg, Label } from './Plot';
import { clamp, mod, p, snapPolar, toP, type Polar } from './math';
import { useIso } from './hooks';
import wording from '../../data/sim-copy/shared.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';
import './sim.css';

/** Bold text that contains math: **a $x$ b** becomes **a** $x$ **b**, which is what MathText can render. */
export const splitBold = (t: string): string => t.replace(/\*\*(.+?)\*\*/g, (_, s: string) => s.split(/(\$[^$]+\$)/).map((x) => (x.startsWith('$') || !x.trim() ? x : x.replace(/^(\s*)(.*?)(\s*)$/, '$1**$2**$3'))).join(''));
/** A formula that needs two lines breaks after = or ≈, never inside a sum, a product or a complex number. */
export const keepTerms = (t: string): string => t.replace(/\$[^$]+\$/g, (f) => f.replace(/\\text\{[^}]*\}|\\(?:cdot|pm)(?![a-zA-Z])|[+-]/g, (m) => (m.startsWith('\\text') ? m : `${m}\\nobreak `)));
const MathText = ({ text }: { text: string }) => <RawMath text={keepTerms(splitBold(text))} />;

export function Sim({ name, title, ask, stage, children, embed = {} }: { name: string; title: string; ask: string; stage: ReactNode; children: ReactNode; embed?: Embed }) {
  const [ready, setReady] = useState(false); useEffect(() => setReady(true), []);
  // Challenges sit under the picture on wide screens and at the end on phones (see `order` in sim.css).
  const kids = Children.toArray(children); const isTry = (k: ReactNode) => isValidElement(k) && (k.type === Tasks || k.type === Quiz);
  return (
    <EmbedCtx.Provider value={embed}><section className="sim" data-sim={name} data-ready={ready || undefined} aria-label={title}>
      <p className="sim-ask"><MathText text={embed.ask ?? ask} /></p>
      <div className="sim-layout"><div className="sim-stage">{stage}{embed.challenge ? <Challenge ask={embed.challenge} answer={embed.answer} /> : kids.filter(isTry)}</div><div className="sim-panel">{kids.filter((k) => !isTry(k))}</div></div>
    </section></EmbedCtx.Provider>
  );
}
export const Controls = ({ children }: { children: ReactNode }) => <div className="sim-controls">{children}</div>;
/** Live readout. Each string is one line of Hebrew + $latex$; falsy lines are dropped. */
export function Readout({ lines, plain }: { lines: (string | false | null | undefined)[]; /** Not numbered for the `lines` prop. */ plain?: boolean }) {
  const { lines: keep } = useEmbed(); const out = lines.map((l, i) => (l && (plain || !keep || keep.includes(i + 1)) ? <div key={i} className="sim-line"><MathText text={l} /></div> : null)).filter(Boolean);
  // While a value changes, a line may wrap or not. The box keeps the largest height so that the slider under it does not move away from the finger.
  const box = useRef<HTMLDivElement>(null), kept = useRef({ width: 0, lines: 0, height: 0 });
  useIso(() => {
    const e = box.current; if (!e) return; const k = kept.current;
    e.style.minHeight = ''; const width = e.offsetWidth, height = e.offsetHeight, same = k.width === width && k.lines === out.length;
    kept.current = { width, lines: out.length, height: same ? Math.max(k.height, height) : height };
    if (kept.current.height > height) e.style.minHeight = `${kept.current.height}px`;
  });
  return out.length ? <div className="sim-readout" ref={box}>{out}</div> : null;
}
/** Challenge written by the author of a unit, with an optional answer to reveal. */
function Challenge({ ask, answer }: { ask: string; answer?: string }) {
  const [open, setOpen] = useState(false);
  return <div className="sim-try"><div className="sim-try-head"><strong>{wording.controls.try}</strong></div><div><MathText text={ask} /></div>
    {answer && <button type="button" className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? wording.controls.hideAnswer : wording.controls.showAnswer}</button>}
    <div aria-live="polite">{open && answer && <div className="sim-try-why"><MathText text={answer} /></div>}</div></div>;
}
export function Slider({ k, label, value, min, max, step = 1, onChange, show }: { k?: string; label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; show?: string }) {
  const id = useId(); const shown = useShown(k); if (!shown) return null; const plain = label.replace(/\\text\{(\w+)\}/g, '$1').replace(/[$\\{}]/g, '');
  return (
    <div className="sim-slider"><label htmlFor={id}><MathText text={label} /></label><output htmlFor={id}><MathText text={`$${show ?? String(value)}$`} /></output>
      <input id={id} type="range" dir="ltr" aria-label={plain} min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} /></div>
  );
}
export const Btn = ({ children, onClick, on, primary }: { children: string; onClick: () => void; on?: boolean; primary?: boolean }) => (
  <button type="button" className={primary ? 'btn btn-primary' : 'chip'} aria-pressed={on} onClick={onClick}><MathText text={children} /></button>
);
export function Row({ children, label, k }: { children: ReactNode; label?: string; k?: string }) {
  if (!useShown(k)) return null;
  return <div className="sim-row" role="group">{label && <span className="sim-row-label"><MathText text={label} /></span>}{children}</div>;
}
export function Pick<T extends string>({ k, options, value, onChange, label }: { k?: string; options: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void; label?: string }) {
  return <Row k={k} label={label}>{options.map(([o, t]) => <Btn key={o} on={o === value} onClick={() => onChange(o)}>{t}</Btn>)}</Row>;
}
export function Check({ k, label, on, set }: { k?: string; label: string; on: boolean; set: (v: boolean) => void }) {
  if (!useShown(k)) return null;
  return <label className="sim-check"><input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} /><MathText text={label} /></label>;
}

export interface Task { ask: string; ok: boolean; why: string }
/** Live challenges: solved the moment the picture satisfies the condition, and then explained. */
export function Tasks({ items }: { items: Task[] }) {
  const { tasks } = useEmbed(); const kept = tasks ? items.filter((_, n) => tasks.includes(n + 1)) : items;
  return kept.length ? <TaskList items={kept} /> : null;
}
function TaskList({ items }: { items: Task[] }) {
  const [i, setI] = useState(0); const [done, setDone] = useState<Record<number, boolean>>(() => ({ 0: items[0].ok }));
  const cur = items[i]; const ok = cur.ok;
  useEffect(() => { if (ok) setDone((d) => (d[i] ? d : { ...d, [i]: true })); }, [ok, i]);
  const solved = !!done[i];
  return (
    <div className={`sim-try${solved ? ' sim-try-ok' : ''}`}>
      <div className="sim-try-head"><strong>{wording.controls.try}</strong>
        {items.length > 1 && <span className="sim-try-nav">{items.map((_, k) => <button key={k} type="button" aria-label={fillSim(done[k] ? wording.controls.solved : wording.controls.challenge, k + 1)} aria-current={k === i || undefined} data-done={done[k] || undefined} onClick={() => setI(k)}>{k + 1}</button>)}</span>}
      </div>
      <div><MathText text={cur.ask} /></div>
      <div aria-live="polite">{solved && <div className="sim-try-why"><strong>{wording.controls.success}</strong> <MathText text={cur.why} /></div>}</div>
      {solved && i < items.length - 1 && <button type="button" className="btn" onClick={() => setI(i + 1)}>{wording.controls.next}</button>}
    </div>
  );
}
/** Multiple choice with feedback. Remount with a new key to reset. */
export function Quiz({ ask, options, answer, why, onAnswer, hint = wording.quiz.hint }: { hint?: string; ask: string; options: string[]; answer: string; why: string; onAnswer?: () => void }) {
  const [pick, setPick] = useState<string | null>(null); const ok = pick === answer; const { tasks } = useEmbed(); if (tasks && !tasks.length) return null;
  return (
    <div className={`sim-try${ok ? ' sim-try-ok' : ''}`}><div className="sim-try-head"><strong>{wording.quiz.heading}</strong></div><div><MathText text={ask} /></div>
      <div className="sim-row" role="group">{options.map((o) => <Btn key={o} on={pick === o} onClick={() => { setPick(o); if (o === answer) onAnswer?.(); }}>{o}</Btn>)}</div>
      <div aria-live="polite">{pick && <div className="sim-try-why">{ok ? <><strong>{wording.quiz.correct}</strong> <MathText text={why} /></> : <>{wording.quiz.incorrect} <MathText text={hint} /></>}</div>}</div>
    </div>
  );
}

/** Complex ratio on its own small plane with the unit circle: drag to choose |q| and arg q. */
export function Dial({ k = 'dial', q, onChange, name = 'q', max = 2, label = wording.diagram.ratio }: { k?: string; q: Polar; onChange: (q: Polar) => void; name?: string; max?: number; label?: string }) {
  const at = toP(q); const R = max * 1.12; const shown = useShown(k); if (!shown) return null;
  return (
    <EmbedCtx.Provider value={{}}><div className="sim-dial"><Plot x={[-R, R]} label={fillSim(wording.diagram.plane, label, name)} xName="Re" yName="Im">
      <Ring at={p(0, 0)} r={1} stroke={C.muted} dash="4 4" fill={C.b} fillOpacity={0.07} />
      <Seg a={p(0, 0)} b={at} stroke={C.b} width={2.5} />
      <Dot at={p(1, 0)} r={3} fill={C.muted} />
      <Label at={p(0, -1)} text="|q|=1" dx={6} dy={14} fill={C.muted} size={12} />
      <Handle at={at} name={name} label={name} color={C.b} valueText={cisText(q)} onMove={(z) => onChange(snapPolar(z, { rMax: max }))} onArrow={(dx, dy) => onChange({ r: clamp(Math.round((q.r + dy * 0.05) * 100) / 100, 0, max), deg: mod(q.deg + dx, 360) })} />
    </Plot></div></EmbedCtx.Provider>
  );
}
export const cisText = (z: Polar): string => fillSim(wording.diagram.polar, Math.round(z.r * 100) / 100, Math.round(z.deg * 10) / 10);
