/** Place and completion of guided lessons, in this browser only. Fires the event of progress.ts so marks on the page refresh. */
import { PROGRESS_EVENT } from './progress';
export const GUIDED_KEY = 'bagrut572:guided:v1';
export interface GuidedState { /** next step to do */ at: number; /** when it was finished for the first time */ done?: number; /** recap text by step */ notes?: Record<number, string> }
let memory: Record<string, GuidedState> | null = null;
const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

function read(): Record<string, GuidedState> {
  if (memory) return memory;
  const out: Record<string, GuidedState> = {};
  try {
    const raw: unknown = JSON.parse(globalThis.localStorage?.getItem(GUIDED_KEY) ?? '{}');
    if (isObj(raw)) for (const [id, s] of Object.entries(raw)) {
      if (!isObj(s) || !Number.isInteger(s.at) || (s.at as number) < 0) continue;
      const notes = isObj(s.notes) ? Object.fromEntries(Object.entries(s.notes).filter(([, v]) => typeof v === 'string')) as Record<number, string> : undefined;
      out[id] = { at: s.at as number, ...(typeof s.done === 'number' && { done: s.done }), ...(notes && { notes }) };
    }
  } catch { /* blocked or damaged: start clean */ }
  return out;
}
export const getGuided = (unitId: string): GuidedState => read()[unitId] ?? { at: 0 };
export const isGuidedDone = (unitId: string): boolean => getGuided(unitId).done !== undefined;
export function saveGuided(unitId: string, change: Partial<GuidedState>): void {
  if (typeof window === 'undefined') return;
  const all = read();
  all[unitId] = { ...(all[unitId] ?? { at: 0 }), ...change };
  try { window.localStorage.setItem(GUIDED_KEY, JSON.stringify(all)); memory = null; } catch { memory = all; }
  try { window.dispatchEvent(new Event(PROGRESS_EVENT)); } catch { /* nobody listens */ }
}
