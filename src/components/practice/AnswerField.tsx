import type { RefObject } from 'react';
import type { Part } from '../../data/types';
import { checkAnswer, parseAnswer, preview } from '../../lib/answers';
import MathText from '../MathText';
import { KEYS } from './ExerciseCard';
import Figure from './Figure';
import './ExerciseCard.css';

export interface Draft { text: string; pick: number | null }
export const NO_DRAFT: Draft = { text: '', pick: null };
/** given: the answer as text for MathText. note: what is nearly right about a wrong answer. */
export type Grade = { problem: string } | { problem?: undefined; given: string; correct: boolean; note?: string };

export function grade(part: Part, { text, pick }: Draft): Grade {
  const { answer } = part;
  if (answer.kind === 'open') return { problem: 'את השאלה הזאת בודקים מול הפתרון.' };
  if (answer.kind === 'choice') return pick === null ? { problem: 'בחרו תשובה.' } : { given: answer.options[pick]!, correct: pick === answer.correct };
  const parsed = text.trim() ? parseAnswer(text) : null, check = checkAnswer(text, answer);
  if (check.status === 'unparseable' || !parsed?.ok) return { problem: check.message || 'כתבו תשובה.' };
  return { given: `$${preview(parsed)}$`, correct: check.status === 'correct', note: check.status === 'near' ? check.message : undefined };
}

interface Props { id: string; part: Part; labelledBy: string; draft: Draft; onChange: (d: Draft) => void; input: RefObject<HTMLInputElement | null>; disabled?: boolean }

/** The answer to one part, without a check button and without feedback: options, or a field with maths keys and a preview. */
export default function AnswerField({ id, part, labelledBy, draft: { text, pick }, onChange, input, disabled = false }: Props) {
  const { answer } = part;
  if (answer.kind === 'choice') return (
    <fieldset className={`ex-options${part.optionFigures ? ' has-figures' : ''}`} aria-labelledby={labelledBy} disabled={disabled}>
      {answer.options.map((o, i) => (
        <label key={i} className={pick === i ? 'is-picked' : undefined}>
          <input type="radio" name={id} checked={pick === i} onChange={() => onChange({ text, pick: i })} /> <MathText text={o} />
          {part.optionFigures?.[i] && <Figure figure={part.optionFigures[i]!} small />}
        </label>
      ))}
    </fieldset>
  );
  const parsed = text.trim() ? parseAnswer(text) : null;
  const put = (s: string) => {
    const el = input.current!, a = el.selectionStart ?? text.length, b = el.selectionEnd ?? a;
    onChange({ text: text.slice(0, a) + s + text.slice(b), pick });
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + s.length, a + s.length); });
  };
  return (
    <>
      <div className="field ex-row">
        <label htmlFor={`${id}-in`}>התשובה שלכם</label>
        <input ref={input} id={`${id}-in`} dir="ltr" type="text" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} readOnly={disabled}
          placeholder={answer.kind === 'complex' ? '3+2i  /  2cis(30)' : '3/4  /  2√3'} value={text} aria-describedby={`${labelledBy} ${id}-pv`}
          onChange={(e) => onChange({ text: e.target.value, pick })} />
      </div>
      <div className="ex-keys" role="group" aria-label="סימנים מתמטיים" dir="ltr">
        {KEYS.filter((k) => !k.complex || answer.kind === 'complex').map((k) => <button key={k.show} type="button" className="btn ex-key" disabled={disabled} aria-label={`הוספת ${k.name}`} onClick={() => put(k.put)}>{k.show}</button>)}
      </div>
      <p className="ex-preview" id={`${id}-pv`}>{parsed && (parsed.ok ? <>הבנו: <MathText text={`$${preview(parsed)}$`} /></> : <span className="ex-muted">{parsed.error}</span>)}</p>
    </>
  );
}
