import type { Moment } from './schema';

// Each of these fields combines an authored sentence with one live value.
// Substitution runs in the component, never as an expression supplied by an editor.
const liveFields: Record<string, string> = {
  'complex-sequences/SortFacts': 'question',
  'space/CardPile': 'headers.2',
  'space/TrueAngle': 'question',
  'vectors/PlaneShift': 'instructions',
  'vectors/RouteGap': 'question',
};

// Rows are linked to particular computed states, in display order.
const caseIds: Record<string, string[]> = {
  'complex-sequences/SortFacts': ['far', 'real', 'value', 'sum', 'back', 'corner'],
  'g10-algebra/NumberTrick': ['start', 'add', 'double', 'subtract', 'halve', 'finish'],
  'g10-geometry/CrossedSticks': ['rect', 'trap', 'none'],
  'g10-geometry/SquareInside': ['par', 'rect', 'rhombus', 'square'],
};

export function checkMoment(data: Moment) {
  const { id, title, instructions, question, options, caption, headers } = data;
  const fields = { title, instructions, question, ...(caption !== undefined && { caption }),
    ...Object.fromEntries(options.map((o, i) => ['options.' + i, o.label])),
    ...Object.fromEntries((headers ?? []).map((h, i) => ['headers.' + i, h])),
  };
  if (data.version !== 1 || Boolean(caption) !== Boolean(headers?.length)) throw new Error(id + ': חסרות כותרות בטבלה או גרסת הפעילות אינה נתמכת');
  if (new Set(options.map(o => o.id)).size !== options.length || new Set(options.map(o => o.label)).size !== options.length)
    throw new Error(id + ': כל ניחוש צריך מזהה ותשובה נפרדים');
  const cases = data.cases ?? [];
  const keys = caseIds[id] ?? [];
  if (cases.length !== keys.length || cases.some((c, i) => c.id !== keys[i]))
    throw new Error(id + ': שמרו על מזהי המצבים ועל סדרם');
  for (const c of cases) {
    if (!c.text.trim() || !c.summary.trim() || (id === 'complex-sequences/SortFacts') !== Boolean(c.explanation?.trim()))
      throw new Error(id + ': בדקו את תוכן המצבים וההסברים');
    if (id === 'g10-algebra/NumberTrick' && !/^\$[^$]+\$$/.test(c.summary))
      throw new Error(id + ': רשמו את הביטוי המתמטי בין סימני דולר');
  }
  const live = liveFields[id];
  if (live && !(live in fields)) throw new Error(id + ': חסר מיקום למספר או לנתון שמתחלף');
  for (const [key, text] of Object.entries(fields)) {
    if (!text.trim()) throw new Error(id + ' ' + key + ': חסר תוכן');
    if (text.split('{{value}}').length !== (key === live ? 2 : 1))
      throw new Error(id + ' ' + key + ': יש לשמור על הסימון {{value}} בשדה המקורי');
  }
}

/** The renderer owns the event IDs and column layout. Check them against its
 * one local record at load time. This module ships neither Zod nor a catalog. */
export function bindMoment<const K extends string>(data: Moment, id: string, choices: readonly K[], columns: number) {
  checkMoment(data);
  if (data.id !== id || data.options.length !== choices.length || (data.headers?.length ?? 0) !== columns)
    throw new Error(id + ': activity does not match the interactive component');
  const options = choices.map((key, i): [K, string] => {
    const option = data.options[i]!;
    if (key !== option.id) throw new Error(id + ': expected guess ' + key + ' at position ' + i);
    return [key, option.label];
  });
  return { ...data, options, caption: data.caption ?? '', headers: data.headers ?? [] };
}
