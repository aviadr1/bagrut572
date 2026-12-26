import { Children, isValidElement, useEffect, useId, useState, type ReactNode } from 'react';
import MathText from '../../components/MathText';
import { C, Dot, Handle, Plot, Ring, Seg, Label } from './Plot';
import { clamp, mod, p, snapPolar, toP, type Polar } from './math';
import './sim.css';

export function Sim({ name, title, ask, stage, children, wide }: { name: string; title: string; ask: string; stage: ReactNode; children: ReactNode; wide?: boolean }) {
  const [ready, setReady] = useState(false); useEffect(() => setReady(true), []);
  // Challenges sit under the picture on wide screens and at the end on phones (see `order` in sim.css).
  const kids = Children.toArray(children); const isTry = (k: ReactNode) => isValidElement(k) && (k.type === Tasks || k.type === Quiz);
  return (
    <section className="sim" data-sim={name} data-ready={ready || undefined} aria-label={title}>
      <p className="sim-ask"><MathText text={ask} /></p>
      <div className={`sim-layout${wide ? ' sim-wide' : ''}`}><div className="sim-stage">{stage}{kids.filter(isTry)}</div><div className="sim-panel">{kids.filter((k) => !isTry(k))}</div></div>
    </section>
  );
}
export const Controls = ({ children }: { children: ReactNode }) => <div className="sim-controls">{children}</div>;
/** Live readout. Each string is one line of Hebrew + $latex$; falsy lines are dropped. */
export const Readout = ({ lines }: { lines: (string | false | null | undefined)[] }) => (
  <div className="sim-readout">{lines.map((l, i) => l ? <div key={i} className="sim-line"><MathText text={l} /></div> : null)}</div>
);
export function Slider({ label, value, min, max, step = 1, onChange, show }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; show?: string }) {
  const id = useId(); const plain = label.replace(/\\text\{(\w+)\}/g, '$1').replace(/[$\\{}]/g, '');
  return (
    <div className="sim-slider"><label htmlFor={id}><MathText text={label} /></label><output htmlFor={id}><MathText text={`$${show ?? String(value)}$`} /></output>
      <input id={id} type="range" dir="ltr" aria-label={plain} min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} /></div>
  );
}
export const Btn = ({ children, onClick, on, primary }: { children: string; onClick: () => void; on?: boolean; primary?: boolean }) => (
  <button type="button" className={primary ? 'btn btn-primary' : 'chip'} aria-pressed={on} onClick={onClick}><MathText text={children} /></button>
);
export const Row = ({ children, label }: { children: ReactNode; label?: string }) => <div className="sim-row" role="group" aria-label={label}>{label && <span className="sim-row-label">{label}</span>}{children}</div>;
export function Pick<T extends string>({ options, value, onChange, label }: { options: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void; label?: string }) {
  return <Row label={label}>{options.map(([k, t]) => <Btn key={k} on={k === value} onClick={() => onChange(k)}>{t}</Btn>)}</Row>;
}
export const Check = ({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) => (
  <label className="sim-check"><input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} /><MathText text={label} /></label>
);

export interface Task { ask: string; ok: boolean; why: string }
/** Live challenges: solved the moment the picture satisfies the condition, and then explained. */
export function Tasks({ items }: { items: Task[] }) {
  const [i, setI] = useState(0); const [done, setDone] = useState<Record<number, boolean>>({});
  const cur = items[i]; const ok = cur.ok;
  useEffect(() => { if (ok) setDone((d) => (d[i] ? d : { ...d, [i]: true })); }, [ok, i]);
  const solved = !!done[i];
  return (
    <div className={`sim-try${solved ? ' sim-try-ok' : ''}`}>
      <div className="sim-try-head"><strong>נסו</strong>
        {items.length > 1 && <span className="sim-try-nav">{items.map((_, k) => <button key={k} type="button" aria-label={`אתגר ${k + 1}${done[k] ? ', נפתר' : ''}`} aria-current={k === i || undefined} data-done={done[k] || undefined} onClick={() => setI(k)}>{k + 1}</button>)}</span>}
      </div>
      <div><MathText text={cur.ask} /></div>
      <div aria-live="polite">{solved && <div className="sim-try-why"><strong>הצלחתם.</strong> <MathText text={cur.why} /></div>}</div>
      {solved && i < items.length - 1 && <button type="button" className="btn" onClick={() => setI(i + 1)}>לאתגר הבא</button>}
    </div>
  );
}
/** Multiple choice with feedback. Remount with a new key to reset. */
export function Quiz({ ask, options, answer, why, onAnswer, hint = 'הזיזו את הנקודה וחפשו עוד מקומות שמקיימים את התנאי.' }: { hint?: string; ask: string; options: string[]; answer: string; why: string; onAnswer?: () => void }) {
  const [pick, setPick] = useState<string | null>(null); const ok = pick === answer;
  return (
    <div className={`sim-try${ok ? ' sim-try-ok' : ''}`}><div className="sim-try-head"><strong>נחשו לפני שמגלים</strong></div><div><MathText text={ask} /></div>
      <Row>{options.map((o) => <Btn key={o} on={pick === o} onClick={() => { setPick(o); if (o === answer) onAnswer?.(); }}>{o}</Btn>)}</Row>
      <div aria-live="polite">{pick && <div className="sim-try-why">{ok ? <><strong>נכון.</strong> <MathText text={why} /></> : <>לא זה. <MathText text={hint} /></>}</div>}</div>
    </div>
  );
}

/** Complex ratio on its own small plane with the unit circle: drag to choose |q| and arg q. */
export function Dial({ q, onChange, name = 'q', max = 2, label = 'המנה' }: { q: Polar; onChange: (q: Polar) => void; name?: string; max?: number; label?: string }) {
  const at = toP(q); const R = max * 1.12;
  return (
    <div className="sim-dial"><Plot x={[-R, R]} label={`${label} ${name} במישור גאוס`} xName="Re" yName="Im">
      <Ring at={p(0, 0)} r={1} stroke={C.muted} dash="4 4" fill={C.b} fillOpacity={0.07} />
      <Seg a={p(0, 0)} b={at} stroke={C.b} width={2.5} />
      <Dot at={p(1, 0)} r={3} fill={C.muted} />
      <Label at={p(0, -1)} text="|q|=1" dx={6} dy={14} fill={C.muted} size={12} />
      <Handle at={at} name={name} label={name} color={C.b} valueText={cisText(q)} onMove={(z) => onChange(snapPolar(z, { rMax: max }))} onArrow={(dx, dy) => onChange({ r: clamp(Math.round((q.r + dy * 0.05) * 100) / 100, 0, max), deg: mod(q.deg + dx, 360) })} />
    </Plot></div>
  );
}
export const cisText = (z: Polar): string => `מודול ${Math.round(z.r * 100) / 100}, זווית ${Math.round(z.deg * 10) / 10} מעלות`;
