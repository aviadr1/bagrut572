/** Parts shared by the interactive moments of the idea pages: a guess, a reply to that guess, and a table that fills in as the student explores. */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import MathText from '../MathText';
import { Btn } from '../../lib/plot/ui';
import './story.css';

export type { Said } from './answer';
/** Remembers everything the student has already reached, so that a reply stays when they move on. */
export function useSeen<T>(first: T[]) {
  const [seen, setSeen] = useState<T[]>(first);
  return [seen, (v: T) => setSeen((s) => (s.includes(v) ? s : [...s, v]))] as const;
}
/** The question comes before the drawing, so there is something to look for in it. */
export function Guess<T extends string>({ ask, options, value, onChange }: { ask: string; options: readonly (readonly [id: T, text: string])[]; value: T | ''; onChange: (id: T) => void }) {
  return (
    <div className="st-guess" role="group" aria-label="הניחוש שלכם">
      <p><strong>נחשו: </strong><MathText text={ask} /></p>
      <div className="sim-row">{options.map(([id, text]) => <Btn key={id} on={value === id} onClick={() => onChange(id)}>{text}</Btn>)}</div>
    </div>
  );
}
/** Answers the guess that was made, with what the student has seen so far. */
export const Reply = ({ text, done }: { text: string; done?: boolean }) => <div className={`st-reply${done ? ' is-done' : ''}`} aria-live="polite"><p key={text}><MathText text={text} /></p></div>;

/** The numbers that matter, live, in the colours of the drawing. `tone` is a CSS colour such as C.b; `strong` is the one to watch. */
export const Live = ({ items }: { items: { text: string; tone?: string; strong?: boolean }[] }) => <div className="sim-readout"><div className="st-live">{items.map((i, n) => (i.strong ? <strong key={n} style={{ color: i.tone }}><MathText text={i.text} /></strong> : <span key={n} style={{ color: i.tone }}><MathText text={i.text} /></span>))}</div></div>;

/** Cells are Hebrew or $math$. A row that was not reached yet shows question marks. */
export function Found({ head, rows, caption }: { caption: string; head: string[]; rows: { key: string; cells: string[]; seen: boolean; now?: boolean }[] }) {
  const cell = (t: string): ReactNode => <MathText text={t} />;
  const box = useRef<HTMLTableElement>(null);
  // Equal columns while everything fits. When something is wider than its cell, the columns follow the content instead.
  useEffect(() => {
    const t = box.current; if (!t) return;
    const fit = () => {
      t.toggleAttribute('data-tight', false);
      const cut = [...t.querySelectorAll('th, td')].some((c) => { const b = c.getBoundingClientRect(); return c.scrollWidth > c.clientWidth + 1 || [...c.querySelectorAll('.katex-html')].some((k) => { const r = k.getBoundingClientRect(); return r.right > b.right + 1 || r.left < b.left - 1; }); });
      t.toggleAttribute('data-tight', cut);
    };
    fit(); addEventListener('resize', fit); return () => removeEventListener('resize', fit);
  });
  return (
    <table ref={box} className="st-found"><caption className="visually-hidden">{caption}</caption>
      <thead><tr>{head.map((h) => <th key={h} scope="col">{cell(h)}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.key} data-now={r.now || undefined}>{r.cells.map((c, i) => (i === 0 ? <th key={i} scope="row">{cell(c)}</th> : <td key={i}>{r.seen ? cell(c) : <span className="st-unknown">?</span>}</td>))}</tr>)}</tbody>
    </table>
  );
}
