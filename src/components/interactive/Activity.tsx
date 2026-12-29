import { useMemo, useState } from 'react';
import { makePreset } from '../../data/interactive/presets';
import type { GraphIntro, Widget, Step } from '../../data/interactive/types';
import { initial } from '../../lib/interactive-logic';
import MathText from '../MathText';
import { WidgetView } from './Picture';
import './graph-intro.css';

/** Only local widget state. No grading, hints, targets or progress writes. */
export default function Activity({ step }: { step: Extract<Step, { kind: 'manipulate' }> }) {
  const w = step.widget;
  const [state, setState] = useState(() => initial(w.params));
  return <>
    <p><MathText text={step.previewText ?? w.intro?.preset.intro ?? step.text} /></p>
    {w.intro ? <GraphExplorer {...w.intro} /> : <>
      <WidgetView w={w} s={state} set={setState} locked={false} />
      <button type="button" className="btn btn-quiet" onClick={() => setState(initial(w.params))}>איפוס</button>
    </>}
  </>;
}

function GraphExplorer({ preset, params, frame }: GraphIntro) {
  const [state, setState] = useState(() => initial(params));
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
    try {
      makePreset({ ...options, expression: value }, params);
      setExpression(value);
      setError(false);
    } catch {
      setError(true); // Keep the last valid curve visible while the student types.
    }
  }
  function reset() {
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
