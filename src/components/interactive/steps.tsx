import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { Help, Option, SmallQuestion, State, Step, Text } from '../../data/interactive/types';
import { parseAnswer, preview } from '../../lib/answers';
import { fillBlanks, firstMisplaced, initial, judgeInput, shuffled } from '../../lib/interactive-logic';
import { getGuided, saveGuided } from '../../lib/interactive-progress';
import MathText from '../MathText';
import { Picture, WidgetView } from './Picture';

type Of<K extends Step['kind']> = Extract<Step, { kind: K }>;
interface Common { seed: string; unit: string; index: number; onSolved: () => void }

export function StepBody({ step, ...c }: { step: Step } & Common) {
  switch (step.kind) {
    case 'explain': return null;
    case 'predict': return <Predict step={step} {...c} />;
    case 'choice': return <Choice step={step} {...c} />;
    case 'input': return <Input step={step} {...c} />;
    case 'blanks': return <Blanks step={step} {...c} />;
    case 'order': return <Order step={step} {...c} />;
    case 'find': return <Find step={step} {...c} />;
    case 'match': return <Match step={step} {...c} />;
    case 'manipulate': return <Manipulate step={step} {...c} />;
    case 'recap': return <Recap step={step} {...c} />;
  }
}

/* ---------- the ladder: reaction and nudge > smaller question > explanation ---------- */
type End = 'self' | 'shown' | null;
function useLadder(help: Help, onSolved: () => void, applyAnswer?: () => void) {
  const [rung, setRung] = useState(0), [say, setSay] = useState<Text>(''), [end, setEnd] = useState<End>(null);
  const climb = (cap: number, text: Text) => {
    // Without a smaller question the second rung keeps the nudge, and the third explains.
    const to = Math.min(cap, rung + 1);
    setSay(text); setRung(Math.max(rung, to));
    if (to === 3) { setEnd('shown'); applyAnswer?.(); onSolved(); }
  };
  return {
    rung, say, end, help,
    /** cap 2: the student can still find the answer by elimination, so only the button leads to the explanation. */
    miss: (text: Text, cap: 2 | 3 = 3) => climb(cap, text || 'עוד לא.'),
    more: () => climb(3, ''),
    clear: () => setSay(''),
    /** Good news on the way, while the step is not finished. */
    note: (text: Text) => setSay(text),
    win: (text: Text = '') => { setSay(text); setEnd('self'); onSolved(); },
  };
}
type Ladder = ReturnType<typeof useLadder>;

function Reaction({ l, done, extra }: { l: Ladder; done: Text; extra?: ReactNode }) {
  const { rung, say, end, help } = l;
  const [tick, setTick] = useState(0);
  return <>
    <div id="gl-say" className="gl-say" role="status" aria-live="polite">
      {end === 'self' && <div className="gl-box is-good"><p><strong>נכון.</strong> {say && <MathText text={say} />}</p><p><MathText text={done} /></p></div>}
      {end === 'shown' && <div className="gl-box is-show">{say && <p><MathText text={say} /></p>}<p><strong>כך זה עובד: </strong><MathText text={help.explain} /></p>{extra}</div>}
      {!end && (say || rung > 0) && <div className="gl-box is-nudge">{say && <p><MathText text={say} /></p>}{rung > 0 && <p><strong>רמז: </strong><MathText text={help.nudge} /></p>}{rung > 1 && extra}</div>}
    </div>
    {!end && rung === 2 && help.sub && <Small key={tick} q={help.sub} />}
    {!end && <button type="button" className="btn btn-quiet gl-help" onClick={() => { l.more(); setTick(tick + 1); }}>{rung === 0 ? 'רמז' : rung === 1 && help.sub ? 'שאלה קטנה שתעזור' : 'הראו לי איך'}</button>}
  </>;
}
function Small({ q }: { q: SmallQuestion }) {
  const [pick, setPick] = useState<number | null>(null), id = useId();
  return (
    <div className="gl-small" role="group" aria-labelledby={id}>
      <p id={id}><strong>קודם שאלה קטנה: </strong><MathText text={q.ask} /></p>
      <Options list={q.options} tried={pick === null ? [] : [pick]} onPick={setPick} right={pick !== null && q.options[pick].ok ? pick : null} />
      <div role="status" aria-live="polite">{pick !== null && <p><MathText text={q.options[pick].say} />{q.options[pick].ok && ' עכשיו חזרו לשאלה.'}</p>}</div>
    </div>
  );
}

/** Buttons that answer at once. Wrong ones stay visible but cannot be pressed again. */
function Options({ list, order, tried, right, onPick, locked }: { list: { text: Text }[]; order?: number[]; tried: number[]; right: number | null; onPick: (i: number) => void; locked?: boolean }) {
  return (
    <div className="gl-options">
      {(order ?? list.map((_, i) => i)).map((i) => {
        const off = locked || right !== null || tried.includes(i);
        return <button key={i} type="button" className={`gl-option${right === i ? ' is-right' : tried.includes(i) ? ' is-tried' : ''}`} aria-disabled={off || undefined} onClick={() => { if (!off) onPick(i); }}>
          <MathText text={list[i].text} />{right === i && <span className="visually-hidden"> (נכון)</span>}{tried.includes(i) && right !== i && <span className="visually-hidden"> (כבר ניסיתם)</span>}
        </button>;
      })}
    </div>
  );
}

function Predict({ step, onSolved }: { step: Of<'predict'> } & Common) {
  const [pick, setPick] = useState<number | null>(null);
  return <>
    <p className="gl-tag">ניחוש, בלי ציון</p>
    <div className="gl-options">{step.options.map((o, i) => (
      <button key={i} type="button" className={`gl-option${pick === i ? ' is-picked' : ''}`} aria-disabled={pick !== null || undefined} aria-pressed={pick === i} onClick={() => { if (pick === null) { setPick(i); onSolved(); } }}><MathText text={o.text} /></button>
    ))}</div>
    <div id="gl-say" className="gl-say" role="status" aria-live="polite">{pick !== null && <div className="gl-box is-show"><p><MathText text={step.options[pick].say} /></p><p><MathText text={step.reveal} /></p></div>}</div>
    {pick !== null && step.revealFigure && <Picture fig={step.revealFigure} />}
  </>;
}

function pickOne(list: Option[]) { return list.findIndex((o) => o.ok); }
function Choice({ step, seed, onSolved }: { step: Of<'choice'> } & Common) {
  const l = useLadder(step.help, onSolved);
  const [tried, setTried] = useState<number[]>([]);
  const good = pickOne(step.options);
  const pick = (i: number) => { if (step.options[i].ok) l.win(step.options[i].say); else { setTried([...tried, i]); l.miss(step.options[i].say, 2); } };
  return <>
    <Options list={step.options} order={step.keepOrder ? undefined : shuffled(step.options.length, seed)} tried={tried} right={l.end ? good : null} onPick={pick} />
    <Reaction l={l} done={step.done} />
  </>;
}
function Find({ step, onSolved }: { step: Of<'find'> } & Common) {
  const l = useLadder(step.help, onSolved);
  const [tried, setTried] = useState<number[]>([]);
  const bad = step.lines.findIndex((x) => x.wrong);
  const pick = (i: number) => { if (i === bad) l.win(step.lines[i].say); else { setTried([...tried, i]); l.miss(step.lines[i].say, 2); } };
  return <>
    <p className="gl-tag">לחצו על השורה שבה נפלה הטעות</p>
    <ol className="gl-lines gl-find">{step.lines.map((x, i) => {
      const off = !!l.end || tried.includes(i);
      return <li key={i}><button type="button" className={`gl-option${l.end && i === bad ? ' is-found' : tried.includes(i) ? ' is-tried' : ''}`} aria-disabled={off || undefined} onClick={() => { if (!off) pick(i); }}><span className="gl-num" aria-hidden="true">{i + 1}</span><MathText text={x.text} /><span className="visually-hidden">{l.end && i === bad ? ' (כאן הטעות)' : tried.includes(i) ? ' (השורה תקינה)' : ''}</span></button></li>;
    })}</ol>
    <Reaction l={l} done={step.done} />
  </>;
}

const KEYS: [show: string, put: string, name: string, complex?: true][] = [['√', '√(', 'שורש'], ['xⁿ', '^', 'חזקה'], ['( )', '(', 'סוגר'], ['/', '/', 'חלקי'], ['π', 'π', 'פאי'], ['i', 'i', 'i', true], ['cis', 'cis(', 'cis', true]];
const EXP_KEYS: typeof KEYS = [['e', 'e', 'e'], ['ln', 'ln(', 'ln']];
function Input({ step, unit, onSolved }: { step: Of<'input'> } & Common) {
  const l = useLadder(step.help, onSolved), id = useId(), field = useRef<HTMLInputElement>(null);
  const [text, setText] = useState(''), [note, setNote] = useState('');
  const parsed = text.trim() ? parseAnswer(text) : null;
  const submit = () => {
    if (l.end) return;
    const v = judgeInput(text, step);
    setNote(v.status === 'unparseable' ? v.say : '');
    if (v.status === 'correct') l.win(); else { if (v.status === 'wrong') l.miss(v.say); field.current?.focus(); }
  };
  const put = (s: string) => {
    const el = field.current!, a = el.selectionStart ?? text.length, b = el.selectionEnd ?? a;
    setText(text.slice(0, a) + s + text.slice(b)); setNote('');
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + s.length, a + s.length); });
  };
  return <>
    <form className="gl-form" noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <div className="gl-entry">
        <div className="gl-field" dir="ltr">
          <label htmlFor={id}><span className="visually-hidden">התשובה שלכם: </span>{step.before && <MathText text={`$${step.before}$`} />}</label>
          <input ref={field} id={id} dir="ltr" type="text" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} value={text} readOnly={!!l.end} aria-describedby={`${id}-p`} onChange={(e) => { setText(e.target.value); setNote(''); }} />
        </div>
        {!l.end && <button type="submit" className="btn btn-primary">בדיקה</button>}
      </div>
      {!l.end && <div className="gl-keys" role="group" aria-label="סימנים מתמטיים" dir="ltr">{[...KEYS, ...(/^(exp-log|growth)\//.test(unit) || /\\ln|e(\^|$)/.test(step.answer.display) ? EXP_KEYS : [])].filter((k) => !k[3] || step.answer.kind === 'complex').map(([show, p, name]) => <button key={show} type="button" className="btn" aria-label={`הוספת ${name}`} onClick={() => put(p)}>{show}</button>)}</div>}
      <p className="gl-preview" id={`${id}-p`}>{parsed?.ok && <>הבנו: <MathText text={`$${preview(parsed)}$`} /></>}<span role="status">{note}</span></p>
    </form>
    <Reaction l={l} done={step.done} extra={l.end === 'shown' && <p><strong>התשובה: </strong><MathText text={`$${step.before ?? ''}${step.answer.display}$`} /></p>} />
  </>;
}

function Blanks({ step, seed, onSolved }: { step: Of<'blanks'> } & Common) {
  const all = step.blanks.map((b) => b.answer);
  const [n, setN] = useState(0), [tried, setTried] = useState<number[]>([]);
  const l = useLadder(step.help, onSolved, () => setN(all.length));
  const now = step.blanks[n];
  const tiles = now ? [{ tex: now.answer, say: '' }, ...now.others] : [];
  const pick = (i: number) => {
    if (i) { setTried([...tried, i]); return l.miss(tiles[i].say, 2); }
    setTried([]); setN(n + 1);
    if (n + 1 === all.length) l.win(); else l.note('נכון. ממשיכים למשבצת הבאה.');
  };
  return <>
    <div className="gl-derive">{step.lines.map((x, i) => <div key={i}><MathText text={fillBlanks(x, all.slice(0, n), n)} /></div>)}</div>
    {now && <div role="group" aria-label={`מה חסר במשבצת ${n + 1} מתוך ${all.length}?`}>
      <p className="gl-tag">מה חסר במשבצת המסומנת? ({n + 1} מתוך {all.length})</p>
      <div className="gl-tiles" dir="ltr">{shuffled(tiles.length, `${seed}.${n}`).map((i) => <button key={`${n}.${i}`} type="button" className={`gl-option${tried.includes(i) ? ' is-tried' : ''}`} aria-disabled={tried.includes(i) || undefined} onClick={() => { if (!tried.includes(i)) pick(i); }}><MathText text={`$${tiles[i].tex}$`} /></button>)}</div>
    </div>}
    <Reaction l={l} done={step.done} />
  </>;
}

function Order({ step, seed, onSolved }: { step: Of<'order'> } & Common) {
  const n = step.lines.length;
  const [order, setOrder] = useState(() => shuffled(n, seed)), [moved, setMoved] = useState(''), [drag, setDrag] = useState<number | null>(null);
  const [why, setWhy] = useState<Text>('');
  const list = useRef<HTMLOListElement>(null);
  const l = useLadder(step.help, onSolved, () => setOrder(step.lines.map((_, i) => i)));
  const move = (from: number, to: number) => {
    if (l.end || to < 0 || to >= n || from === to) return false;
    const o = [...order]; o.splice(to, 0, ...o.splice(from, 1)); setOrder(o); l.clear();
    return true;
  };
  // Listeners on the window: React moves the dragged node in the page, which would end a pointer capture.
  const onMove = useRef((_y: number) => {});
  onMove.current = (y) => {
    const i = order.indexOf(drag!), rows = [...list.current!.children].map((r) => r.getBoundingClientRect());
    if (i > 0 && y < rows[i - 1].top + rows[i - 1].height / 2) move(i, i - 1);
    else if (i < n - 1 && y > rows[i + 1].top + rows[i + 1].height / 2) move(i, i + 1);
  };
  useEffect(() => {
    if (drag === null) return;
    const m = (e: PointerEvent) => onMove.current(e.clientY), end = () => setDrag(null);
    addEventListener('pointermove', m); addEventListener('pointerup', end); addEventListener('pointercancel', end);
    return () => { removeEventListener('pointermove', m); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); };
  }, [drag]);
  const byButton = (from: number, to: number, cls: string) => {
    const line = order[from];
    if (!move(from, to)) return;
    setMoved(`השורה עברה למקום ${to + 1} מתוך ${n}`);
    requestAnimationFrame(() => list.current?.querySelector<HTMLElement>(`[data-line="${line}"] ${cls}`)?.focus({ preventScroll: true }));
  };
  const check = () => {
    const bad = firstMisplaced(order);
    if (bad < 0) return l.win();
    setWhy(step.lines[bad].why);
    l.miss(bad === 0 ? 'השורה הראשונה עוד לא במקום. ממה מתחילים?' : bad === 1 ? 'השורה הראשונה במקום. בדקו מה בא מיד אחריה.' : `${bad} השורות הראשונות במקום. בדקו מה בא מיד אחריהן.`);
  };
  return <>
    <ol className="gl-lines gl-order" ref={list}>{order.map((line, i) => (
      <li key={line} data-line={line} className={drag === line ? 'is-drag' : undefined}>
        {!l.end && <span className="gl-grip" aria-hidden="true"
          onPointerDown={(e) => { if (e.button || drag !== null) return; e.preventDefault(); setDrag(line); }}>⠿</span>}
        <div className="gl-line"><MathText text={step.lines[line].text} /></div>
        {!l.end && <span className="gl-move">
          <button type="button" className="gl-up" aria-label={`להעלות את שורה ${i + 1}`} aria-disabled={i === 0 || undefined} onClick={() => byButton(i, i - 1, '.gl-up')}>↑</button>
          <button type="button" className="gl-down" aria-label={`להוריד את שורה ${i + 1}`} aria-disabled={i === n - 1 || undefined} onClick={() => byButton(i, i + 1, '.gl-down')}>↓</button>
        </span>}
      </li>
    ))}</ol>
    <p className="visually-hidden" role="status">{moved}</p>
    {!l.end && <button type="button" className="btn btn-primary" onClick={check}>בדיקת הסדר</button>}
    <Reaction l={l} done={step.done} extra={!l.end && why && <p><MathText text={why} /></p>} />
  </>;
}

function Match({ step, seed, onSolved }: { step: Of<'match'> } & Common) {
  const n = step.pairs.length, all = step.pairs.map((_, i) => i);
  const [done, setDone] = useState<number[]>([]), [now, setNow] = useState(0), [tried, setTried] = useState<Record<number, number[]>>({});
  const l = useLadder(step.help, onSolved, () => setDone(all));
  const miss = tried[now] ?? [];
  const pick = (i: number) => {
    if (i !== now) { setTried({ ...tried, [now]: [...miss, i] }); return l.miss(step.pairs[now].hint, 2); }
    const d = [...done, i]; setDone(d);
    if (d.length === n) return l.win();
    setNow(all.find((k) => !d.includes(k))!); l.note('נכון. ממשיכים לזוג הבא.');
  };
  return <>
    <ol className="gl-match">{step.pairs.map((q, i) => {
      const ok = done.includes(i);
      return <li key={i} className={ok ? 'is-ok' : i === now ? 'is-now' : undefined}>
        <button type="button" className="gl-left" aria-current={i === now && !ok ? 'true' : undefined} aria-disabled={ok || undefined} onClick={() => { if (!ok) { setNow(i); l.clear(); } }}>
          {typeof q.left === 'string' ? <MathText text={q.left} /> : <span className="visually-hidden">{q.left.label}</span>}
          {typeof q.left !== 'string' && <span aria-hidden="true">תמונה {i + 1}</span>}
        </button>
        {typeof q.left !== 'string' && <Picture fig={q.left} />}
        <span className="gl-slot">{ok ? <MathText text={q.right} /> : i === now ? 'בחרו התאמה למטה' : ''}</span>
      </li>;
    })}</ol>
    {!l.end && done.length < n && <div role="group" aria-label={`מה מתאים לפריט ${now + 1}?`}>
      <p className="gl-tag">מה מתאים לפריט המסומן?</p>
      <div className="gl-options">{shuffled(n, seed).filter((i) => !done.includes(i)).map((i) => <button key={i} type="button" className={`gl-option${miss.includes(i) ? ' is-tried' : ''}`} aria-disabled={miss.includes(i) || undefined} onClick={() => { if (!miss.includes(i)) pick(i); }}><MathText text={step.pairs[i].right} /></button>)}</div>
    </div>}
    <Reaction l={l} done={step.done} />
  </>;
}

function Manipulate({ step, onSolved }: { step: Of<'manipulate'> } & Common) {
  const [s, setS] = useState<State>(() => initial(step.widget.params));
  const l = useLadder(step.help, onSolved, () => setS(step.solution));
  const check = () => { if (step.goal(s)) l.win(); else l.miss(step.near.find((x) => x.when(s))?.say ?? ''); };
  return <>
    <WidgetView w={step.widget} s={s} set={(v) => { setS(v); l.clear(); }} locked={!!l.end} />
    {!l.end && <button type="button" className="btn btn-primary" onClick={check}>בדיקה</button>}
    <Reaction l={l} done={step.done} />
  </>;
}

function Recap({ step, unit, index, onSolved }: { step: Of<'recap'> } & Common) {
  const id = useId();
  const [text, setText] = useState(() => getGuided(unit).notes?.[index] ?? ''), [open, setOpen] = useState(false), [ticks, setTicks] = useState<number[]>([]);
  const compare = () => { setOpen(true); if (text.trim()) saveGuided(unit, { notes: { ...getGuided(unit).notes, [index]: text.slice(0, 2000) } }); onSolved(); };
  return <>
    <label className="gl-tag" htmlFor={id}>במילים שלכם (אפשר גם לומר בקול). נשמר רק במכשיר הזה.</label>
    <textarea id={id} className="gl-area" rows={4} dir="auto" maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} />
    {!open && <button type="button" className="btn btn-primary" onClick={compare}>השוואה להסבר שלנו</button>}
    <div id="gl-say" className="gl-say" role="status" aria-live="polite">{open && <div className="gl-box is-show"><p><strong>כך היינו אומרים את זה: </strong><MathText text={step.model} /></p></div>}</div>
    {open && <fieldset className="gl-points"><legend>מה מזה הופיע אצלכם?</legend>
      {step.points.map((t, i) => <label key={i}><input type="checkbox" checked={ticks.includes(i)} onChange={() => setTicks(ticks.includes(i) ? ticks.filter((k) => k !== i) : [...ticks, i])} /> <MathText text={t} /></label>)}
      <p className="gl-tag" role="status">{ticks.length === step.points.length ? 'הכול שם. אתם יכולים להסביר את זה למישהו אחר.' : ticks.length ? 'שימו לב למה שלא סימנתם: זה מה שכדאי לזכור מכאן.' : ''}</p>
    </fieldset>}
  </>;
}
