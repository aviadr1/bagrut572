import { useMemo, useState } from 'react';
import { makePreset } from '../../data/interactive/presets';
import type { GraphIntro, Widget, Preview, State } from '../../data/interactive/types';
import { initial } from '../../lib/interactive-logic';
import MathText from '../MathText';
import { WidgetView } from './Picture';
import './graph-intro.css';

/** Feedback is local. Starting the guide still uses its saved position. */
export default function Activity({ step, goal }: { step: Preview; goal?: string }) {
  const w = step.widget;
  const [state, setState] = useState(() => initial(w.params));
  const [checked, setChecked] = useState(false);
  const [edited, setEdited] = useState(false);
  const solved = !edited && step.goal(state);
  const feedback = solved ? step.done : step.near.find(n => n.when(state))?.say || step.help.nudge;
  const showTitle = Boolean(step.title && step.title.trim() !== goal?.trim());
  function move(next: State) {
    setChecked(false);
    setState(next);
  }
  return <>
    {showTitle && <h3 className="gl-activity-title"><MathText text={step.title} /></h3>}
    <p><MathText text={step.previewText ?? w.intro?.preset.intro ?? step.text} /></p>
    <div className="gl-check" data-solved={solved}>
      <button type="button" className="btn" disabled={edited} onClick={() => setChecked(true)}>בדיקה</button>
      {!w.intro && <button type="button" className="btn btn-quiet" onClick={() => move(initial(w.params))}>איפוס</button>}
      <strong aria-live="polite">{solved ? 'נכון! פתרתם את הפעילות.' : checked && !edited ? 'עוד לא. נסו שוב.' : ''}</strong>
    </div>
    {edited && <p>שיניתם את הפונקציה. לבדיקת השאלה המקורית לחצו על ״איפוס״.</p>}
    {checked && !edited && <div className={'gl-box ' + (solved ? 'is-good' : 'is-nudge')} role="status">
      <p><MathText text={feedback} /></p>
    </div>}
    {w.intro ? <GraphExplorer {...w.intro} state={state} setState={move} onEdit={setEdited} />
      : <WidgetView w={w} s={state} set={move} locked={false} />}
    {solved && !checked && <div className="gl-box is-good"><p><strong>נכון! </strong><MathText text={feedback} /></p></div>}
  </>;
}

function GraphExplorer({ preset, params, frame, state, setState, onEdit }: GraphIntro & {
  state: State; setState: (next: State) => void; onEdit: (edited: boolean) => void;
}) {
  const [draft, setDraft] = useState(preset.expression);
  const [expression, setExpression] = useState(preset.expression);
  const [tangent, setTangent] = useState(!!preset.tangent);
  const [derivative, setDerivative] = useState(!!preset.derivative);
  const [error, setError] = useState(false);
  const options = { ...preset, handle: preset.handle ?? 'P' };
  const widget = useMemo<Widget>(() => {
    const graph = makePreset({ ...options, expression, tangent, derivative }, params);
    return {
      ...frame, aspect: Math.min(frame.aspect ?? 0.7, 0.55), params,
      draw: graph.draw!, read: graph.read, drag: [graph.handle!],
    };
  }, [preset, params, frame, expression, tangent, derivative]);

  function edit(value: string) {
    setDraft(value);
    onEdit(value !== preset.expression);
    try {
      makePreset({ ...options, expression: value }, params);
      setExpression(value);
      setError(false);
    } catch {
      setError(true); // Keep the last valid curve visible while the student types.
    }
  }
  function reset() {
    onEdit(false);
    setDraft(preset.expression);
    setExpression(preset.expression);
    setError(false);
    setTangent(!!preset.tangent);
    setDerivative(!!preset.derivative);
    setState(initial(params));
  }

  return (
    <div className="gl-editable">
      <div className="gl-graph-tools">
        <label className="gl-expression" dir="ltr">
          f({preset.variable ?? 'x'}) =
          <input aria-label="ביטוי הפונקציה" dir="ltr" value={draft} onChange={e => edit(e.currentTarget.value)}
            spellCheck={false} autoCapitalize="none" autoComplete="off" maxLength={256} aria-invalid={error} />
        </label>
        <label><input type="checkbox" checked={tangent} onChange={e => setTangent(e.target.checked)} />משיק</label>
        <label><input type="checkbox" checked={derivative} onChange={e => setDerivative(e.target.checked)} />נגזרת</label>
        <button type="button" className="btn btn-quiet" onClick={reset}>איפוס</button>
      </div>
      {error && <p className="gl-status" role="status">בדקו את הביטוי. הגרף מציג את הפונקציה התקינה האחרונה.</p>}
      <WidgetView w={widget} s={state} set={setState} locked={false} />
    </div>
  );
}
