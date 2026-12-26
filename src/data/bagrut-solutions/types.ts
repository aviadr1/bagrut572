export type PlotColor = 1 | 2 | 3 | 4 | 5;

export interface BagrutDiagramSpec {
  /** Accessible Hebrew description of the figure. */
  alt: string;
  caption?: string;
  x: [number, number];
  y: [number, number];
  axes?: boolean;
  xName?: string;
  yName?: string;
  grid?: boolean;
  circles?: { cx: number; cy: number; r: number; color?: PlotColor; dash?: boolean; fill?: boolean }[];
  polys?: { pts: [number, number][]; color?: PlotColor; close?: boolean; dash?: boolean; fill?: boolean }[];
  segments?: { from: [number, number]; to: [number, number]; color?: PlotColor; dash?: boolean; arrow?: boolean }[];
  arcs?: { cx: number; cy: number; r: number; startDeg: number; endDeg: number; color?: PlotColor; label?: string }[];
  dots?: { at: [number, number]; label?: string; dx?: number; dy?: number; color?: PlotColor; hollow?: boolean }[];
  texts?: { at: [number, number]; text: string; color?: PlotColor }[];
}

export interface SolutionStep {
  /** Short heading for this step. */
  title: string;
  /** Clear Hebrew explanation of the move (supports inline $...$). */
  explain: string;
  /** Optional display LaTeX formulas (raw LaTeX without $$). */
  math?: string[];
  /** Optional exam grader justification ("נימוק לבגרות"). */
  reason?: string;
}

export interface SolutionPart {
  /** Sub-part label, e.g. "סעיף א", "סעיף ב(1)". */
  label: string;
  /** Concise original summary of what this sub-part asks. */
  ask: string;
  /** Optional per-part diagram. */
  diagram?: BagrutDiagramSpec;
  /** Numbered step-by-step derivation. */
  steps: SolutionStep[];
  /** Highlighted final answer (supports inline $...$). */
  answer: string;
}

export interface BagrutFullSolution {
  /** Matches BagrutLink.id, e.g. "572-2026-1-q3". */
  id: string;
  /** Concise original summary of the givens in our own words. */
  setup: string;
  /** Overview diagram for the question. */
  diagram?: BagrutDiagramSpec;
  /** Step-by-step justified solution per sub-part. */
  parts: SolutionPart[];
  /** Question-specific pitfalls to watch out for. */
  mistakes?: string[];
}
