import { createContext, useContext } from 'react';
/** Props every simulation accepts, for embedding it in a unit about one technique. See docs/sims.md. */
export interface Embed {
  /** Replaces the opening question. */ ask?: string;
  /** Ids of the controls to keep; [] hides them all. Default: all. */ controls?: string[];
  /** Names of the points that can be dragged; the others stay as fixed points. Default: all. */ move?: string[];
  /** Numbers (from 1) of the readout lines to keep; [] hides the readout. Default: all. */ lines?: number[];
  /** Numbers (from 1) of the built-in challenges to keep; [] hides them and the built-in quiz. Default: all. */ tasks?: number[];
  /** Your own challenge, shown instead of the built-in ones. */ challenge?: string;
  /** Answer to `challenge`, behind a button. */ answer?: string;
}
export const EmbedCtx = createContext<Embed>({});
export const useEmbed = () => useContext(EmbedCtx);
export const useShown = (k?: string): boolean => { const { controls } = useEmbed(); return !controls || (k !== undefined && controls.includes(k)); };
