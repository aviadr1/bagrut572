/** Parts shared by the interactive moments of the idea pages: a guess, a reply to that guess, and a table that fills in as the student explores. */
import type { ReactNode } from 'react';
import MathText from '../MathText';
import { Btn } from '../../lib/plot/ui';
import './story.css';

export type Option = readonly [id: string, text: string];
/** The question comes before the drawing, so there is something to look for in it. */
export function Guess({ ask, options, value, onChange }: { ask: string; options: readonly Option[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="st-guess" role="group" aria-label="הניחוש שלכם">
      <p><strong>נחשו: </strong><MathText text={ask} /></p>
      <div className="sim-row">{options.map(([id, text]) => <Btn key={id} on={value === id} onClick={() => onChange(id)}>{text}</Btn>)}</div>
    </div>
  );
}
/** Answers the guess that was made, with what the student has seen so far. */
export const Reply = ({ text, done }: { text: string; done?: boolean }) => <div className={`st-reply${done ? ' is-done' : ''}`} aria-live="polite"><p key={text}><MathText text={text} /></p></div>;

/** Cells are Hebrew or $math$. A row that was not reached yet shows question marks. */
export function Found({ head, rows, caption }: { caption: string; head: string[]; rows: { key: string; cells: string[]; seen: boolean; now?: boolean }[] }) {
  const cell = (t: string): ReactNode => <MathText text={t} />;
  return (
    <table className="st-found"><caption className="visually-hidden">{caption}</caption>
      <thead><tr>{head.map((h) => <th key={h} scope="col">{cell(h)}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.key} data-now={r.now || undefined}>{r.cells.map((c, i) => (i === 0 ? <th key={i} scope="row">{cell(c)}</th> : <td key={i}>{r.seen ? cell(c) : <span className="st-unknown">?</span>}</td>))}</tr>)}</tbody>
    </table>
  );
}
