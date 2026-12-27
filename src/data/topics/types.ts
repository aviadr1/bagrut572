import type { TopicId } from '../curriculum';

/** topics/<id>/topic.ts */
export interface Topic {
  id: TopicId;
  title: string;
  /** a shorter name for the slab of the spiral, when the title is long */
  short?: string;
  /** one line for the topic list */
  blurb: string;
  /** false: its pages are built for review, but nothing links to them and search engines are told to skip them */
  ready: boolean;
  /** lesson ids, `<topic id>/<nn-slug>`, in order */
  lessons: string[];
}
/** topics/<id>/sheet.ts: the parts of the printable summary page that are not formulas. $math$ allowed. */
export interface SheetExtras {
  /** what you see in a question, and which tool it calls for */
  triage: { see: string; tool: string }[];
  mistakes: string[];
}
