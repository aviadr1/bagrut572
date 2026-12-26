/** Mock exams that their authors published openly, question by question: what each asks for, in our own words, and the units it needs.
 * All three were read in full. GuyAI's 20 mocks are only linked (resources.json): its terms forbid building a content database, so index them only with its permission.
 * No question or solution text is copied; the links open the author's own page or file. */
export interface MockQuestion { n: number; asks: string; units: string[]; url: string; solution: string }
export interface Mock { id: string; title: string; source: string; year?: string; note: string; questions: MockQuestion[] }

/** asks, units, then for PDF files the page of the question and of its solution. */
type Row = [asks: string, units: string[], page?: number, solutionPage?: number];
const ROWS: Record<string, Row[]> = {
  'am-1': [ // pages: 1/1 2/3 2/6 3/7 4/8
    ['שני מעגלים: מצב הדדי לפי פרמטר, משיק משותף ונקודות עם משיקים שווים', ['analytic/01-line-and-circle/06-two-circles', 'analytic/01-line-and-circle/04-tangent-at-point', 'analytic/05-loci/04-tangents-and-bisectors', 'analytic/01-line-and-circle/02-point-line-distance'], 1, 1],
    ['פירמידה ישרה: ניצבות, מישורים, זווית בין ישר למישור וישר חיתוך', ['vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/04-relations-and-angles/05-angle-line-plane', 'vectors/04-relations-and-angles/03-two-planes', 'vectors/05-distances/06-volume'], 2, 3],
    ['משוואה עם מנה בחזקה 4, פתרונות על ישר אחד ודלתון חסום במעגל', ['complex/05-roots/01-nth-roots', 'complex/06-equations/06-combined', 'complex/02-gauss-plane/04-areas', 'complex/07-loci/01-circle'], 2, 6],
    ['נגזרת של מכפלה עם $e^x$, קדומה עם אסימפטוטה נתונה ומנה של שתי פונקציות', ['exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch', 'exp-log/04-integrals/02-inner-derivative'], 3, 7],
    ['שחזור פונקציה עם ln בריבוע מהנגזרת, משיק, פיתול ואי־שוויון מהגרף', ['exp-log/02-logarithmic/03-derivative', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'], 4, 8],
  ],
  'am-2': [ // pages: 6/10 7/11 8/13 9/14 10/16
    ['מרכזי מעגלים שמשיקים לישר ולמעגל: פרבולה, משיק ואנך מהמוקד', ['analytic/05-loci/03-by-definition', 'analytic/05-loci/06-two-moving-points', 'analytic/02-parabola/03-tangent-at-point', 'analytic/02-parabola/06-combined'], 6, 10],
    ['פירמידה עם מכפלות סקלריות נתונות, מישור מקביל וישרים מצטלבים', ['vectors/02-dot-product/01-definition-and-angle', 'vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/04-relations-and-angles/01-two-lines', 'vectors/04-relations-and-angles/04-angle-between-lines'], 7, 11],
    ['שורשים מסדר 5, סדרה הנדסית שנבנית מהם והכנסת איבר בין כל שניים', ['complex/05-roots/01-nth-roots', 'complex-sequences/03-roots-as-sequence/01-solutions-as-terms', 'complex-sequences/01-spirals/05-real-or-imaginary', 'complex-sequences/01-spirals/03-find-q', 'complex-sequences/04-exam-strategy/03-derived-sequences'], 8, 13],
    ['פונקציה מעריכית שחוקרים מהנגזרת השנייה חזרה אל הפונקציה', ['exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/06-reciprocal'], 9, 14],
    ['סכום של ln וההופכי שלו: אסימפטוטות, השקה לציר ופונקציה שמוגדרת באינטגרל', ['exp-log/03-investigation/07-log-in-denominator', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/05-transformations', 'exp-log/04-integrals/02-inner-derivative'], 10, 16],
  ],
  'mm': [
    ['מעגל שמזיזים ומותחים לאליפסה, ואותה אליפסה במישור גאוס', ['analytic/05-loci/02-recognise-curve', 'analytic/03-ellipse/05-stretch-and-shift', 'analytic/03-ellipse/04-focal-triangle', 'complex/07-loci/05-conics']],
    ['פרבולה שמוקדה על אליפסה, ונקודה שמחלקת מיתר ביחס נתון', ['analytic/02-parabola/02-find-p', 'analytic/03-ellipse/02-canonical-equation', 'analytic/05-loci/05-moving-point']],
    ['שלושה מספרים על ישר דרך הראשית, ואיזו משוואה מתאימה להם', ['complex/03-polar-form/06-ratio-and-angle', 'complex/04-de-moivre/03-real-or-imaginary']],
    ['סדרה הנדסית מרוכבת: מכפלת איברים, ומשולש שהוא בסיס של פירמידה', ['complex-sequences/01-spirals/03-find-q', 'complex-sequences/02-sums/05-product', 'complex-sequences/04-exam-strategy/02-areas', 'space/01-angles-in-solids/01-line-and-base', 'space/01-angles-in-solids/04-angle-between-planes', 'space/02-areas-and-volumes/02-pyramid']],
    ['ישר ומישור: מצב הדדי של ישרים, מישור דרך ישר ונקודה וניצבות', ['vectors/04-relations-and-angles/01-two-lines', 'vectors/03-lines-and-planes/06-plane-through-lines', 'vectors/04-relations-and-angles/02-line-and-plane']],
  ],
};

const AM = 'https://www.em-math.com/%D7%9C%D7%9E%D7%95%D7%A8%D7%99%D7%9D%202026/';
const AM_EXAM = `${AM}%E2%80%8F%E2%80%8F572%20%D7%9E%D7%91%D7%97%D7%A0%D7%99%D7%9D.pdf`;
const AM_SOLUTION = `${AM}%E2%80%8F%E2%80%8F572%20%D7%A4%D7%AA%D7%A8%D7%95%D7%A0%D7%95%D7%AA.pdf`;
const SAMPLE = `https://www.melumad.co.il/${encodeURI('פתרון-דוגמה-572-1')}/`;

function mock(id: string): Mock {
  const questions = ROWS[id]!.map(([asks, units, p, s], i): MockQuestion => {
    const url = id === 'mm' ? SAMPLE : `${AM_EXAM}#page=${p}`;
    return { n: i + 1, asks, units, url, solution: p ? `${AM_SOLUTION}#page=${s}` : url };
  });
  if (id === 'mm') return { id, title: 'שאלות דמויות בגרות 582, דוגמה 1', source: 'מרכז המורים הארצי למתמטיקה, באתר מלומד', note: 'השאלות של מרכז המורים, הפתרון של מלומד. פתוח לכולם.', questions };
  return { id, title: `מתכונת 572 לקיץ 2026, מבחן ${id.slice(3)}`, source: 'א.מ. ספרי מתמטיקה', year: '2026', note: 'קובץ מבחנים וקובץ פתרונות מלאים, פתוחים לכולם.', questions };
}
export const MOCKS: Mock[] = Object.keys(ROWS).map(mock);

/** Mock questions that need the unit. */
export function mocksForUnit(unit: string): (MockQuestion & { mock: Mock })[] {
  return MOCKS.flatMap((m) => m.questions.filter((q) => q.units.includes(unit)).map((q) => ({ ...q, mock: m })));
}
