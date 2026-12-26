import type { TopicId } from './curriculum';

/** Every question of the 34 sittings in exam-map.ts: what each part asks for, in our own words, and the units that teach it.
 * Each paper was opened on the Ministry site; the page numbers were checked by looking at the page.
 * No question text, answers or pictures are copied here, only descriptions and links.
 * The 582 papers of 2023-2026 (winter and both summer sittings) hold the same five questions as 572, so they are not listed again. */
export interface ExamPart { parts: string; technique: string; units: string[] }
export interface RealQuestion {
  /** 572-2026-8-3: paper, year, sitting folder on the Ministry site, question. */
  id: string;
  exam: '572' | '582'; year: number; folder: number; moed: string; n: number; topic: TopicId;
  /** 1 short and direct, 2 regular, 3 needs an idea or several topics. */
  level: 1 | 2 | 3;
  /** Has a part that is outside the 2027 focus or outside the current syllabus. */
  outside: boolean;
  asks: string; parts: ExamPart[];
  /** The official paper, opened at the right page. */
  paper: string; page: number;
  /** The official final answers (not a worked solution), opened at the right page. */
  answers?: string;
}
type Row = { n: number; topic: TopicId; level: 1 | 2 | 3; outside?: boolean; asks: string; parts: string[][] };

const BASE = 'https://meyda.education.gov.il/sheeloney_bagrut';
export const MOED: Record<number, string> = { 1: 'חורף', 2: 'חורף, נבצרים', 3: 'חורף, מועד מאוחר', 6: 'קיץ, מועד א', 8: 'קיץ, מועד ב', 9: 'קיץ, מועד מיוחד' };
/** The Ministry has no answers file for 572 in summer 2023. The 582 file of the same sitting covers the same questions. */
const ANSWERS_IN_582 = ['572-2023-6', '572-2023-8'];

function paper(exam: '572' | '582', year: number, folder: number, pages: number[], answerPages: number[] | null, rows: Row[]): RealQuestion[] {
  const code = ANSWERS_IN_582.includes(`${exam}-${year}-${folder}`) ? '582' : exam;
  return rows.map(({ parts, outside = false, ...q }, i) => ({
    id: `${exam}-${year}-${folder}-${q.n}`, exam, year, folder, moed: MOED[folder], outside, ...q,
    parts: parts.map(([labels, technique, ...units]) => ({ parts: labels, technique, units })),
    paper: `${BASE}/${year}/${folder}/HEB/35${exam}.pdf#page=${pages[i]}`, page: pages[i],
    ...(answerPages && { answers: `${BASE}/Pitronot_bagrut/${year}/${folder}/pitron-035${code}-00-HEB.pdf#page=${answerPages[i]}` }),
  }));
}

/** Newest sitting first. Each part: labels, technique, unit ids (none when the site does not teach it). */
export const REAL_QUESTIONS: RealQuestion[] = [
  ...paper('572', 2026, 8, [2,3,3,4,4], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'פרבולה עם p: משיק, מעגל שמרכזו במוקד ומרכזי מעגלים שמשיקים לו מבפנים', parts: [
      ['א', 'חיתוך של פרבולה וישר בעזרת p', 'analytic/02-parabola/04-parabola-and-line'],
      ['ב', 'משיק לפרבולה, ומרחק המוקד ממנו כרדיוס', 'analytic/02-parabola/03-tangent-at-point', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/04-tangent-at-point'],
      ['ג', 'נקודת ההשקה של משיק ומעגל', 'analytic/01-line-and-circle/04-tangent-at-point'],
      ['ד', 'p מתוך אורך קטע', 'analytic/02-parabola/02-find-p'],
      ['ה', 'מרכזי מעגלים שמשיקים מבפנים: הפרש רדיוסים קבוע', 'analytic/05-loci/03-by-definition', 'analytic/01-line-and-circle/06-two-circles'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'פירמידה ריבועית: נקודה עם פרמטר על מקצוע, אורך, מישור והשוואת נפחים', parts: [
      ['א', 'וקטור בין שתי נקודות על מקצועות', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/03-divide-segment'],
      ['ב', 'פרמטר מתוך אורך של וקטור', 'vectors/02-dot-product/02-length'],
      ['ג', 'פירמידה במערכת צירים ומישור דרך שלוש נקודות', 'vectors/03-lines-and-planes/07-solid-in-axes', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/03-lines-and-planes/05-switching-forms'],
      ['ד', 'השוואת נפחים בלי לחשב: בסיס משותף או גובה משותף', 'vectors/05-distances/06-volume', 'space/02-areas-and-volumes/06-distance-by-volume'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'מכפלה ומנה בהצגה קוטבית, משוואה ממעלה 4 ושטח מרובע', parts: [
      ['א,ב', 'זווית ורדיוס מתוך מכפלה, מנה ושיעורי נקודה', 'complex/03-polar-form/03-product-and-quotient', 'complex/03-polar-form/01-to-polar'],
      ['ג', 'ארבעה שורשים של משוואה מהצורה $z^4=w$', 'complex/05-roots/01-nth-roots'],
      ['ד', 'מעגל סביב הראשית ורדיוס מתוך שטח מרובע', 'complex/07-loci/01-circle', 'complex/02-gauss-plane/04-areas'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'סכום של שני שברים מעריכיים עם קבוע: אסימפטוטות, סקיצה ושטח', parts: [
      ['א', 'תחום ואסימפטוטות אנכיות ואופקיות', 'exp-log/03-investigation/01-asymptotes'],
      ['ב', 'הוכחה שהנגזרת שלילית תמיד', 'exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/02-extrema'],
      ['ג', 'קבוע מתוך אסימפטוטה אופקית נתונה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/01-exponential/04-combined'],
      ['ד,ה', 'מכנה משותף, חיתוך עם הציר וסקיצה', 'exp-log/01-exponential/01-equations', 'exp-log/03-investigation/03-sketch'],
      ['ו', 'שטח בעזרת אינטגרל שבו המונה הוא נגזרת המכנה', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'ln של ביטוי ריבועי פחות פונקציה קווית, ואחר כך ln של הפונקציה כולה', parts: [
      ['א', 'נקודות קיצון של פונקציה עם ln', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/02-extrema'],
      ['ב', 'תחומי קעירות', 'exp-log/03-investigation/02-extrema'],
      ['ג', 'סקיצה עם חיתוך יחיד', 'exp-log/03-investigation/03-sketch'],
      ['ד', 'הרכבה עם ln: תחום, אסימפטוטות וקיצון מתוך הגרף הקודם', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/08-combined', 'exp-log/05-derivative-graphs/03-combined'],
    ] },
  ]),
  ...paper('572', 2026, 6, [2,3,4,5,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'משיק לפרבולה, מעגל שמשיק גם לה וגם לציר, ומקום גאומטרי לפי אורך משיק', parts: [
      ['א', 'נקודה על פרבולה לפי שיפוע המשיק', 'analytic/02-parabola/03-tangent-at-point'],
      ['ב', 'מעגל מתוך שני משיקים נתונים', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/01-line-and-circle/04-tangent-at-point'],
      ['ג', 'אורך משיק קבוע: מעגל עם אותו מרכז', 'analytic/01-line-and-circle/05-tangent-from-point', 'analytic/05-loci/04-tangents-and-bisectors', 'analytic/05-loci/01-condition-to-equation'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'תיבה: צירוף של וקטורים, נקודה במישור ומרחק ממישור', parts: [
      ['א,ב', 'הבעת וקטורים בתיבה בעזרת שלושה וקטורים', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/01-add-and-scale'],
      ['ג', 'נקודה במישור לפי צירוף של שני וקטורים', 'vectors/01-geometric-vectors/06-line-meets-plane', 'vectors/01-geometric-vectors/04-parallel-and-collinear'],
      ['ד', 'אורכי מקצועות מתוך ישר שמאונך למישור', 'vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/02-dot-product/03-perpendicular-vectors'],
      ['ה', 'מרחק נקודה ממישור בעזרת אורך האנך', 'vectors/02-dot-product/05-foot-of-perpendicular', 'vectors/02-dot-product/02-length'],
    ] },
    { n: 3, topic: 'complex', level: 3, asks: 'שורשים שלישיים, שני מספרים על ישר דרך הראשית, שטח מרובע ומשוואה עם צמוד והופכי', parts: [
      ['א', 'שלושת השורשים של משוואה מהצורה $z^3=w$', 'complex/05-roots/01-nth-roots'],
      ['ב', 'שתי נקודות על ישר דרך הראשית: הפרש זוויות של 180°', 'complex/03-polar-form/06-ratio-and-angle', 'complex/07-loci/03-lines-and-rays'],
      ['ג', 'השוואת מספר לפתרון שכבר נמצא', 'complex/03-polar-form/01-to-polar'],
      ['ד', 'שטח מרובע במישור גאוס', 'complex/02-gauss-plane/04-areas'],
      ['ה', 'הצמוד וההופכי נמצאים על אותה קרן', 'complex/03-polar-form/07-inverse-quadrilateral', 'complex/06-equations/02-conjugate-equations', 'complex/03-polar-form/03-product-and-quotient'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'חזקה כפול ביטוי עם ln: חקירה, הפונקציה 1/f ופרמטר מתוך שטח', parts: [
      ['א,ב', 'חיתוך עם הציר ופרמטר מתוך שיפוע משיק', 'exp-log/02-logarithmic/02-rules-and-equations', 'exp-log/01-exponential/03-tangent', 'exp-log/02-logarithmic/04-combined'],
      ['ג,ד', 'קיצון וסקיצה', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ה', 'הפונקציה ההופכית 1/f: תחום, אסימפטוטות וסקיצה', 'exp-log/03-investigation/06-reciprocal', 'exp-log/03-investigation/07-log-in-denominator'],
      ['ו', 'שטח עם $\\frac{1}{x\\cdot(\\dots\\ln x)}$ ומציאת גבול', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area', 'exp-log/04-integrals/06-combined'],
    ] },
    { n: 5, topic: 'exp-log', level: 3, asks: 'מעריכית ו־ln יחד: נגזרת שהיא ריבוע, גרף הנגזרת ופרמטר לשתי נקודות קיצון', parts: [
      ['א', 'תחום ואסימפטוטה אנכית של ln עם מעריכית', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/01-asymptotes'],
      ['ב,ג', 'פישוט הנגזרת, ירידה בכל התחום ומשיק אופקי', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/02-extrema'],
      ['ד,ה', 'סקיצת הפונקציה וסקיצת הנגזרת', 'exp-log/03-investigation/03-sketch', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ו', 'תוספת קווית: כמה פעמים הנגזרת שווה למספר', 'exp-log/05-derivative-graphs/03-combined', 'exp-log/03-investigation/03-sketch'],
    ] },
  ]),
  ...paper('572', 2026, 1, [2,2,3,4,5], [2,2,2,2,2], [
    { n: 1, topic: 'analytic', level: 2, asks: 'אליפסה דרך נקודה, אמצעי קטעים ומעגל שמשיק לשני ישרים', parts: [
      ['א', 'משוואת אליפסה מתוך נקודה ומוקד', 'analytic/03-ellipse/03-find-equation'],
      ['ב', 'מקום גאומטרי של אמצעי קטעים כשנקודה נעה על ישר', 'analytic/05-loci/05-moving-point'],
      ['ג', 'מעגל שמשיק לשני ישרים מקבילים', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/01-line-and-circle/04-tangent-at-point'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'תיבה שנתונה במשוואות: אורכי מקצועות, זווית ונפח', parts: [
      ['א', 'אורך מקצוע כמרחק נקודה ממישור', 'vectors/05-distances/01-point-to-plane', 'vectors/05-distances/07-solid-from-equations'],
      ['ב', 'נקודה על ישר לפי מרחק נתון', 'vectors/03-lines-and-planes/02-parametric-line', 'vectors/03-lines-and-planes/01-coordinates'],
      ['ג', 'מישור דרך ישר ובמאונך למישור נתון', 'vectors/03-lines-and-planes/06-plane-through-lines', 'vectors/03-lines-and-planes/04-plane-equation'],
      ['ד', 'פרמטר מתוך זווית בין ישרים', 'vectors/04-relations-and-angles/04-angle-between-lines', 'vectors/04-relations-and-angles/07-unknown-length'],
      ['ה', 'נפח תיבה ממרחק נקודה למישור', 'vectors/05-distances/01-point-to-plane', 'vectors/05-distances/06-volume'],
    ] },
    { n: 3, topic: 'complex', level: 3, asks: 'פרבולה במישור גאוס, מצולע של שורשים רביעיים ומרובע של w, ההופכי והנגדיים', parts: [
      ['א', 'תנאי עם מודול וחלק מדומה שמתאר פרבולה', 'complex/07-loci/05-conics', 'analytic/05-loci/03-by-definition'],
      ['ב', 'פתרונות משוואה ממעלה 4 עם פרמטרים', 'complex/05-roots/01-nth-roots'],
      ['ג,ד', 'המרובע של w, ההופכי והנגדיים, ומתי הוא מעוין', 'complex/03-polar-form/07-inverse-quadrilateral', 'complex/03-polar-form/06-ratio-and-angle'],
      ['ה', 'יחס שטחים בין שני מצולעים', 'complex/05-roots/02-regular-polygon', 'complex/02-gauss-plane/04-areas'],
    ] },
    { n: 4, topic: 'exp-log', level: 3, asks: 'פונקציה מהצורה נגזרת כפול מעריכית: סימן, חקירה ושטח', parts: [
      ['א', 'סימן של מכפלה מתוך עלייה וירידה', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/01-exponential/02-derivative'],
      ['ב,ג', 'אסימפטוטות, קיצון וסקיצה כש־1/x במעריך', 'exp-log/03-investigation/07-log-in-denominator', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ד', 'נגזרת פנימית באינטגרל ופרמטר מתוך שטח', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/06-combined', 'exp-log/04-integrals/03-area'],
    ] },
    { n: 5, topic: 'exp-log', level: 3, asks: 'ביטוי עם 1 חלקי ln בריבוע: פרמטר, פונקציה קדומה ו־ln של ערך מוחלט', parts: [
      ['א,ב', 'תחום ופרמטר מתוך נקודת קיצון', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/07-log-in-denominator', 'exp-log/02-logarithmic/04-combined'],
      ['ג', 'פונקציה קדומה וקבוע מתוך נקודת פיתול', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/05-derivative-graphs/03-combined'],
      ['ד,ה', 'חקירת הקדומה וסקיצה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch', 'exp-log/03-investigation/07-log-in-denominator'],
      ['ו', 'ln של ערך מוחלט: תחום והתאמת גרף', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/03-investigation/08-combined'],
    ] },
  ]),
  ...paper('572', 2025, 8, [2,3,3,4,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'אליפסה עם פרמטר, מעגל שמרכזו במוקד, משיק וריבוע', parts: [
      ['א', 'מוקד האליפסה ומעגל סביבו', 'analytic/03-ellipse/02-canonical-equation', 'analytic/01-line-and-circle/03-circle-equation'],
      ['ב', 'יחס קטעים ונקודת חלוקה', 'analytic/03-ellipse/04-focal-triangle', 'analytic/01-line-and-circle/01-line-equation'],
      ['ג', 'משיק למעגל בנקודה', 'analytic/01-line-and-circle/04-tangent-at-point'],
      ['ד,ה', 'ישר מקביל במרחק נתון ומציאת הפרמטר', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/08-combined'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'מנסרה משולשת: נקודות על ישר אחד, מישור, מרחק ונפח', parts: [
      ['א', 'הוכחה ששלוש נקודות על ישר אחד ויחס הקטעים', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/01-geometric-vectors/03-divide-segment', 'vectors/01-geometric-vectors/02-basis-in-solid'],
      ['ב', 'שיעורי נקודות לפי יחס חלוקה', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/03-lines-and-planes/07-solid-in-axes'],
      ['ג', 'משוואת מישור דרך שלוש נקודות', 'vectors/03-lines-and-planes/05-switching-forms', 'vectors/03-lines-and-planes/04-plane-equation'],
      ['ד', 'מרחק נקודה ממישור ונפח פירמידה', 'vectors/05-distances/01-point-to-plane', 'vectors/05-distances/06-volume'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'חילוק, שורשים שלישיים, מספר וחזקתו על ישר אחד ושטח מצולע אחרי כפל', parts: [
      ['א', 'חילוק בעזרת הצמוד', 'complex/01-algebraic-form/03-division'],
      ['ב', 'שורשים מסדר 3', 'complex/05-roots/01-nth-roots'],
      ['ג', 'מספר והחזקה השלישית שלו על ישר דרך הראשית', 'complex/04-de-moivre/03-real-or-imaginary', 'complex/03-polar-form/06-ratio-and-angle'],
      ['ד', 'שטח של מצולע לפי זוויות מהראשית', 'complex/02-gauss-plane/04-areas', 'complex/05-roots/02-regular-polygon'],
      ['ה', 'כפל במספר מרוכב: סיבוב, והשטח גדל פי ריבוע המודול', 'complex/03-polar-form/05-rotation-by-angle', 'complex-sequences/04-exam-strategy/02-areas', 'complex-sequences/01-spirals/01-rotate-and-stretch'],
    ] },
    { n: 4, topic: 'exp-log', level: 3, asks: 'מנה של מעריכית וקווית עם קבוע: שתי אסימפטוטות, גרף הנגזרת וטענה על אינטגרל', parts: [
      ['א,ב', 'אסימפטוטות, קיצון וקבוע מתוך אסימפטוטה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/01-exponential/04-combined'],
      ['ג', 'סקיצה', 'exp-log/03-investigation/03-sketch'],
      ['ד', 'סקיצת הנגזרת מתוך הגרף ונקודות הפיתול', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ה', 'הערכת אינטגרל בעזרת שטח של משולש', 'exp-log/04-integrals/05-without-computing'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'מנה עם x ו־ln, הפונקציה 1/f ואינטגרל עם ln בתוך ln', parts: [
      ['א,ב,ג', 'תחום, אסימפטוטה אנכית, עלייה וירידה וסקיצה', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/01-asymptotes', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/03-sketch'],
      ['ד', 'הפונקציה 1/f', 'exp-log/03-investigation/06-reciprocal', 'exp-log/03-investigation/07-log-in-denominator'],
      ['ה', 'אינטגרל שבו 1/x הוא נגזרת פנימית ושטח', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area'],
    ] },
  ]),
  ...paper('572', 2025, 6, [2,3,3,4,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'מעגל שמשיק לישר, הזזה, אליפסה כמקום גאומטרי ומשולש המוקדים', parts: [
      ['א', 'רדיוס בעזרת השלמה לריבוע', 'analytic/01-line-and-circle/03-circle-equation'],
      ['ב', 'תנאי השקה: מרחק המרכז מהישר', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/04-tangent-at-point'],
      ['ג', 'הזזת מעגל ונקודה שתלויה בנקודה נעה', 'analytic/03-ellipse/05-stretch-and-shift', 'analytic/05-loci/05-moving-point'],
      ['ד,ה', 'היקף ושטח מקסימלי של משולש המוקדים', 'analytic/03-ellipse/04-focal-triangle'],
    ] },
    { n: 2, topic: 'vectors', level: 3, asks: 'פירמידה שבסיסה מקבילית: ניצבות, מישור שמקביל למקצוע וטענות', parts: [
      ['א', 'הבעת וקטור לאמצע קטע', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/03-divide-segment'],
      ['ב', 'ניצבות גוררת צלעות שוות', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/02-dot-product/02-length'],
      ['ג', 'שיעורי נקודות מתוך אורך ומקבילית', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/03-lines-and-planes/07-solid-in-axes'],
      ['ד', 'מישור דרך ישר ובמקביל לישר אחר', 'vectors/03-lines-and-planes/06-plane-through-lines', 'vectors/03-lines-and-planes/05-switching-forms'],
      ['ה', 'טענות על ישר ומישור מקבילים', 'vectors/04-relations-and-angles/02-line-and-plane', 'vectors/04-relations-and-angles/08-combined'],
    ] },
    { n: 3, topic: 'complex', level: 3, asks: 'אנך אמצעי, משוואה ריבועית עם מקדמים מרוכבים וסיבוב של ריבוע', parts: [
      ['א', 'מרחקים שווים משתי נקודות: אנך אמצעי', 'complex/07-loci/02-perpendicular-bisector'],
      ['ב', 'משוואה ריבועית עם מקדמים מרוכבים', 'complex/06-equations/01-complex-quadratic', 'complex/01-algebraic-form/05-square-root'],
      ['ג', 'סיבוב ריבוע ומציאת n ו־b במשוואה $z^n=b$', 'complex/05-roots/03-polygon-to-equation', 'complex/03-polar-form/05-rotation-by-angle', 'complex/05-roots/02-regular-polygon'],
    ] },
    { n: 4, topic: 'exp-log', level: 3, asks: 'מנה מעריכית לפי סימן הפרמטר, התאמת גרפים והשוואת אינטגרלים', parts: [
      ['א', 'תחום, אסימפטוטות ועלייה לפי סימן הפרמטר', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/08-combined'],
      ['ב', 'התאמת גרף לפונקציה', 'exp-log/03-investigation/03-sketch'],
      ['ג,ד', 'הפונקציה 1/(f+c)', 'exp-log/03-investigation/06-reciprocal', 'exp-log/03-investigation/05-transformations'],
      ['ה', 'השוואת אינטגרלים מתוך הגרף, בלי לחשב', 'exp-log/04-integrals/05-without-computing'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'ln של חזקה זוגית, ריבוע הפונקציה ושטח של נגזרת חלקי פונקציה', parts: [
      ['א', 'תחום וזוגיות של ln של חזקה זוגית', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/04-symmetry-and-absolute'],
      ['ב,ג', 'ריבוע של ln פחות קבוע: חיתוכים, קיצון וסקיצה', 'exp-log/02-logarithmic/02-rules-and-equations', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ד', 'אינטגרל של נגזרת חלקי הפונקציה', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area', 'exp-log/05-derivative-graphs/02-area-under-derivative'],
    ] },
  ]),
  ...paper('572', 2025, 1, [2,3,3,4,5], [2,2,2,2,2], [
    { n: 1, topic: 'analytic', level: 2, asks: 'מעגל כמקום גאומטרי מזווית ישרה, פרבולה שמוקדה ידוע ומשיקים מקבילים', parts: [
      ['א', 'זווית ישרה מול קטע קבוע: מעגל שהקטע קוטרו', 'analytic/05-loci/07-excluded-points', 'analytic/05-loci/01-condition-to-equation'],
      ['ב', 'פרמטר מתוך שטח מקסימלי של משולש', 'analytic/01-line-and-circle/07-circle-from-conditions'],
      ['ג', 'משוואת פרבולה מתוך המוקד וחיתוך עם מעגל', 'analytic/02-parabola/02-find-p', 'analytic/02-parabola/05-parabola-and-circle'],
      ['ד', 'משיק לפרבולה ומשיק מקביל למעגל, המרחק ביניהם', 'analytic/02-parabola/03-tangent-at-point', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/04-tangent-at-point'],
    ] },
    { n: 2, topic: 'vectors', level: 3, asks: 'פירמידה משולשת: הוכחת ניצבות, ישר מקביל למקצוע ויחס נפחים', parts: [
      ['א', 'ניצבות מתוך שוויון אורכים של סכום והפרש', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/02-dot-product/02-length'],
      ['ב', 'שיעורי קודקודים מתוך אמצע וגובה', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/03-lines-and-planes/07-solid-in-axes'],
      ['ג', 'הצגה פרמטרית של ישר ונקודת חיתוך עם מישור', 'vectors/03-lines-and-planes/02-parametric-line', 'vectors/04-relations-and-angles/02-line-and-plane', 'vectors/01-geometric-vectors/06-line-meets-plane'],
      ['ד', 'יחס נפחים בלי לחשב כל נפח', 'vectors/05-distances/06-volume', 'space/02-areas-and-volumes/06-distance-by-volume', 'space/02-areas-and-volumes/07-similar-solids'],
    ] },
    { n: 3, topic: 'complex', level: 3, asks: 'ההופכי בהצגה קוטבית, שטח משולש ומצולע שנבנה משתי משוואות ממעלה 8', parts: [
      ['א', 'ההופכי בהצגה קוטבית', 'complex/03-polar-form/03-product-and-quotient', 'complex/03-polar-form/07-inverse-quadrilateral'],
      ['ב', 'זווית מתוך שטח משולש שקודקודיו w, 1/w והראשית', 'complex/03-polar-form/07-inverse-quadrilateral', 'complex/02-gauss-plane/04-areas'],
      ['ג', 'איחוד פתרונות של שתי משוואות: כמה קודקודים ועל איזה מעגל', 'complex/05-roots/01-nth-roots', 'complex/05-roots/02-regular-polygon', 'complex/02-gauss-plane/03-conjugate-symmetry'],
      ['ד', 'המודול מתוך שטח מצולע משוכלל', 'complex/05-roots/02-regular-polygon'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'מעריכית פחות שבר מעריכי, ln של מעריכית ושטח שמוביל לפרמטר', parts: [
      ['א,ב', 'אסימפטוטות, קיצון וסקיצה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'תחום ונגזרת של ln של מעריכית', 'exp-log/02-logarithmic/01-domain', 'exp-log/02-logarithmic/03-derivative'],
      ['ד,ה', 'שטח בעזרת הקדומה מהסעיף הקודם ומציאת הפרמטר', 'exp-log/04-integrals/04-given-primitive', 'exp-log/04-integrals/03-area', 'exp-log/04-integrals/06-combined'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'מנה של ln ו־x עם פרמטר, שחזור פונקציה מהנגזרת וגרף של ערך מוחלט', parts: [
      ['א,ב', 'אסימפטוטות, חיתוך, קיצון וסקיצה עם פרמטר', 'exp-log/03-investigation/01-asymptotes', 'exp-log/02-logarithmic/03-derivative', 'exp-log/02-logarithmic/04-combined', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'פרמטר מתוך נקודת חיתוך', 'exp-log/02-logarithmic/02-rules-and-equations'],
      ['ד', 'פונקציה קדומה דרך נקודה, כש־ln בריבוע', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/01-basic'],
      ['ה', 'התאמת גרף לערך מוחלט של הפונקציה', 'exp-log/03-investigation/04-symmetry-and-absolute'],
    ] },
  ]),
  ...paper('572', 2024, 8, [2,3,3,4,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'מעוין ומעגל חסום, פרבולה כמקום גאומטרי ומעגלים שמשיקים למעגל נתון', parts: [
      ['א', 'ישר לפי נקודה ומרחק מהראשית', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/01-line-equation'],
      ['ב,ג', 'מעגל חסום ונקודת השקה', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/01-line-and-circle/04-tangent-at-point'],
      ['ד', 'אנך אמצעי וישר מקביל: מרחקים שווים מנקודה ומישר', 'analytic/05-loci/03-by-definition', 'analytic/02-parabola/01-definition', 'analytic/05-loci/06-two-moving-points'],
      ['ה', 'מעגלים שמשיקים מבפנים ומבחוץ', 'analytic/01-line-and-circle/06-two-circles'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'פירמידה ריבועית לפי שלושה וקטורים מהקודקוד: מכפלה סקלרית, זווית ומישור הבסיס', parts: [
      ['א', 'הבעת צלעות הבסיס בעזרת שלושת הווקטורים', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/01-add-and-scale'],
      ['ב', 'מכפלה סקלרית בעזרת גובה מאונך', 'vectors/02-dot-product/01-definition-and-angle', 'vectors/02-dot-product/04-perpendicular-to-plane'],
      ['ג', 'זווית בין מקצוע לבסיס', 'vectors/04-relations-and-angles/05-angle-line-plane', 'space/01-angles-in-solids/01-line-and-base'],
      ['ד', 'משוואת מישור מתוך כיוון בתוך המישור וציר מקביל', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/03-lines-and-planes/06-plane-through-lines'],
      ['ה', 'קודקוד לפי מרחק וניצבות', 'vectors/02-dot-product/02-length', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/03-lines-and-planes/01-coordinates'],
    ] },
    { n: 3, topic: 'complex', level: 3, asks: 'שורשים מסדר 6, פסילת פתרונות שמאפסים מכנה וסיבוב של מלבן', parts: [
      ['א', 'שורשים מסדר 6 ופסילת מי שמאפס את המכנה', 'complex/05-roots/01-nth-roots', 'complex/06-equations/04-substitution', 'complex-sequences/03-roots-as-sequence/03-polynomial-by-sum'],
      ['ב', 'שטח המרובע שנשאר', 'complex/02-gauss-plane/04-areas', 'complex/05-roots/02-regular-polygon'],
      ['ג,ד', 'מכפלת הקודקודים אחרי סיבוב: כל קודקוד תורם את הזווית', 'complex/03-polar-form/05-rotation-by-angle', 'complex/03-polar-form/03-product-and-quotient', 'complex/04-de-moivre/03-real-or-imaginary'],
    ] },
    { n: 4, topic: 'exp-log', level: 3, asks: 'הגרפים של x כפול מעריכית ושל מעריכית מוזזת קובעים את תחומי העלייה של מנה', parts: [
      ['א,ב', 'אסימפטוטה, קיצון וסקיצה של שתי פונקציות', 'exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'אסימפטוטות וחיתוך של מנה', 'exp-log/03-investigation/01-asymptotes'],
      ['ד,ה', 'מספר הפתרונות של נגזרת שווה אפס מתוך חיתוך גרפים', 'exp-log/03-investigation/03-sketch', 'exp-log/05-derivative-graphs/03-combined'],
      ['ו', 'סקיצה כשנקודות הקיצון ידועות רק כאותיות', 'exp-log/03-investigation/03-sketch', 'exp-log/03-investigation/08-combined'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'מנה עם ln: שחזור הפונקציה מהנגזרת, 1 חלקי הפונקציה עם פרמטר והתאמת גרף', parts: [
      ['א', 'חיתוך עם הציר', 'exp-log/02-logarithmic/02-rules-and-equations'],
      ['ב', 'פונקציה קדומה לפי ערך בקיצון', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/05-derivative-graphs/03-combined'],
      ['ג,ד', 'הפונקציה קבוע ועוד b/g: תחום, חיתוך וקיצון', 'exp-log/03-investigation/06-reciprocal', 'exp-log/03-investigation/05-transformations', 'exp-log/03-investigation/08-combined'],
      ['ה', 'התאמת גרף', 'exp-log/03-investigation/03-sketch', 'exp-log/03-investigation/06-reciprocal'],
    ] },
  ]),
  ...paper('572', 2024, 6, [2,3,3,4,4], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'שני מעגלים: ישר של נקודות עם משיקים שווים, שטח משולש ומשיק לפרבולה', parts: [
      ['א', 'אורכי משיקים שווים לשני מעגלים', 'analytic/05-loci/04-tangents-and-bisectors', 'analytic/01-line-and-circle/05-tangent-from-point'],
      ['ב', 'ניצבות לקו המרכזים והשוואת מרחקים', 'analytic/01-line-and-circle/01-line-equation', 'analytic/01-line-and-circle/06-two-circles'],
      ['ג', 'נקודה על ישר לפי שטח משולש', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/08-combined'],
      ['ד', 'משיק לפרבולה בנקודה', 'analytic/02-parabola/02-find-p', 'analytic/02-parabola/03-tangent-at-point'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'שני ישרים שנחתכים: פרמטר מתוך זווית, מישור ונקודה לפי נפח פירמידה', parts: [
      ['א', 'נקודת חיתוך של שני ישרים', 'vectors/04-relations-and-angles/01-two-lines', 'vectors/03-lines-and-planes/02-parametric-line'],
      ['ב', 'פרמטר מתוך זווית בין ישרים', 'vectors/04-relations-and-angles/04-angle-between-lines', 'vectors/04-relations-and-angles/07-unknown-length'],
      ['ג,ד', 'מישור שמכיל שני ישרים נחתכים', 'vectors/03-lines-and-planes/06-plane-through-lines', 'vectors/03-lines-and-planes/04-plane-equation'],
      ['ה', 'נקודה על האנך למישור לפי נפח', 'vectors/05-distances/06-volume', 'vectors/05-distances/02-foot-and-reflection', 'vectors/05-distances/07-solid-from-equations'],
    ] },
    { n: 3, topic: 'complex', level: 3, asks: 'מעוין שמרכזו בראשית, המספרים ההופכיים, משוואה עם צמוד וסכום הפתרונות', parts: [
      ['א', 'כפל ב־i לסיבוב של 90° ומתיחה פי 2', 'complex/02-gauss-plane/05-rotation-by-i', 'complex/03-polar-form/05-rotation-by-angle'],
      ['ב', 'ההופכיים של קודקודי מעוין ושטח המרובע שלהם', 'complex/03-polar-form/07-inverse-quadrilateral', 'complex/03-polar-form/03-product-and-quotient', 'complex/02-gauss-plane/04-areas'],
      ['ג', 'חזקה 11 שווה לצמוד: מודול 1, מעלה 12 וסכום אפס', 'complex/06-equations/02-conjugate-equations', 'complex/05-roots/04-roots-of-unity', 'complex/05-roots/05-sum-and-product', 'complex/03-polar-form/02-to-algebraic'],
      ['ד', 'השוואת שטח של מצולע משוכלל לשטח מרובע', 'complex/05-roots/02-regular-polygon'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'מנה מעריכית עם מכנה בריבוע, הפונקציה 1/f והערכת אינטגרל', parts: [
      ['א', 'תחום, אסימפטוטות וחיתוכים עם פרמטר', 'exp-log/03-investigation/01-asymptotes', 'exp-log/01-exponential/01-equations'],
      ['ב', 'פרמטר מתוך נקודת קיצון', 'exp-log/01-exponential/04-combined', 'exp-log/03-investigation/02-extrema'],
      ['ג,ד,ה', 'הפונקציה 1/f באותה מערכת צירים ונקודות המפגש', 'exp-log/03-investigation/06-reciprocal'],
      ['ו', 'הערכת אינטגרל לפי ערכי הפונקציות', 'exp-log/04-integrals/05-without-computing'],
    ] },
    { n: 5, topic: 'exp-log', level: 3, asks: 'x כפול ביטוי ריבועי ב־ln: פיתול, סקיצת הנגזרת ושטח בעזרת קדומה שהתקבלה', parts: [
      ['א,ב', 'עלייה, ירידה ונקודת פיתול', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/02-extrema'],
      ['ג,ד', 'סימן, סקיצת הפונקציה וסקיצת הנגזרת', 'exp-log/03-investigation/03-sketch', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ה,ו', 'שטח בעזרת הקדומה מהסעיפים הקודמים', 'exp-log/04-integrals/04-given-primitive', 'exp-log/04-integrals/03-area'],
    ] },
  ]),
  ...paper('572', 2024, 1, [2,3,3,4,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'פרבולה כמקום גאומטרי במשולש ישר זווית, משיק ומעגל שמשיק לשני ישרים', parts: [
      ['א,ב', 'אמצע היתר: מקום גאומטרי עם פרמטר חיובי או שלילי', 'analytic/05-loci/06-two-moving-points', 'analytic/05-loci/05-moving-point', 'analytic/05-loci/03-by-definition'],
      ['ג', 'משיק לפרבולה שמקביל לניצב', 'analytic/02-parabola/03-tangent-at-point'],
      ['ד', 'פרמטר ושיעורי נקודות לפי אורך', 'analytic/02-parabola/02-find-p', 'analytic/02-parabola/06-combined'],
      ['ה', 'מעגל שמשיק לשני ישרים מקבילים', 'analytic/01-line-and-circle/07-circle-from-conditions'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'ישר ומישור עם אותו פרמטר: לא מקבילים, מאונכים וטענה על מישור שמכיל ישר', parts: [
      ['א', 'הוכחה שהישר אינו מקביל למישור', 'vectors/04-relations-and-angles/02-line-and-plane'],
      ['ב', 'פרמטר מתוך ישר שמאונך למישור', 'vectors/04-relations-and-angles/02-line-and-plane', 'vectors/03-lines-and-planes/04-plane-equation'],
      ['ג', 'נקודת החיתוך', 'vectors/04-relations-and-angles/02-line-and-plane', 'vectors/05-distances/02-foot-and-reflection'],
      ['ד', 'האם הנקודה על הישר: מישור אחד או אינסוף', 'vectors/03-lines-and-planes/06-plane-through-lines', 'vectors/03-lines-and-planes/02-parametric-line'],
    ] },
    { n: 3, topic: 'complex-sequences', level: 2, asks: 'מעגל במישור גאוס, ואז סדרה הנדסית שהאיבר הראשון והחמישי שלה נקבעו ממנו', parts: [
      ['א', 'מעגל מתוך תנאי עם מודול וצמוד', 'complex/07-loci/01-circle', 'complex/02-gauss-plane/03-conjugate-symmetry'],
      ['ב', 'נקודה על אותה קרן לפי יחס מודולים', 'complex/03-polar-form/06-ratio-and-angle', 'complex/03-polar-form/01-to-polar', 'complex-sequences/01-spirals/06-rays-and-polygons'],
      ['ג', 'כל המנות מתוך האיבר הראשון והחמישי', 'complex-sequences/01-spirals/03-find-q', 'complex-sequences/01-spirals/02-general-term', 'complex/05-roots/01-nth-roots'],
      ['ד', 'סכום של איבר כפול הצמוד שלו: סדרת ריבועי המודולים', 'complex-sequences/04-exam-strategy/03-derived-sequences', 'complex-sequences/01-spirals/04-moduli', 'sequences/02-finite-sum/01-formula'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'שתי מנות של פולינום ומעריכית, שאחת היא הנגזרת של השנייה', parts: [
      ['א', 'פרמטר מתוך השוואה לנגזרת', 'exp-log/01-exponential/02-derivative', 'exp-log/01-exponential/04-combined'],
      ['ב,ג', 'חיתוכים, קיצון ושתי סקיצות באותה מערכת', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ד', 'שטח בעזרת הקדומה הנתונה', 'exp-log/04-integrals/04-given-primitive', 'exp-log/04-integrals/03-area'],
      ['ה', 'אינטגרל של נגזרת חלקי ריבוע הפונקציה', 'exp-log/04-integrals/02-inner-derivative'],
    ] },
    { n: 5, topic: 'exp-log', level: 3, asks: 'מנה של ln פחות x ו־ln ועוד x, כשנקודה אחת ידועה רק כאות', parts: [
      ['א', 'תחום, חיתוך ואסימפטוטה מתוך הגרף של ln', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/01-asymptotes'],
      ['ב', 'הסבר מהגרף על מיקום הנקודה', 'exp-log/03-investigation/03-sketch'],
      ['ג,ד', 'קיצון, עלייה וסקיצה', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch', 'exp-log/03-investigation/07-log-in-denominator'],
      ['ה', 'סקיצה של מעריכית של הפונקציה', 'exp-log/03-investigation/08-combined', 'exp-log/05-derivative-graphs/03-combined'],
    ] },
  ]),
  ...paper('572', 2023, 8, [2,3,3,4,4], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'מעגל לפי סכום ריבועי מרחקים, הזזה, אליפסה קנונית ומעגלים שמשיקים לישר ולצירים', parts: [
      ['א', 'סכום ריבועי מרחקים קבוע נותן מעגל', 'analytic/05-loci/01-condition-to-equation', 'analytic/05-loci/02-recognise-curve'],
      ['ב', 'הזזת מעגל, ואליפסה מתוך קודקוד ומרחק בין ישרים מקבילים', 'analytic/03-ellipse/05-stretch-and-shift', 'analytic/03-ellipse/03-find-equation', 'analytic/01-line-and-circle/02-point-line-distance'],
      ['ג', 'מעגל שמשיק לשני הצירים ולישר', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/01-line-and-circle/02-point-line-distance'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'פירמידה: פרמטר מתוך מקבילות למישור, שיעורים, נפח ומצב הדדי', parts: [
      ['א,ב', 'הבעת וקטור ופרמטר מתוך מקבילות למישור הבסיס', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/01-geometric-vectors/06-line-meets-plane'],
      ['ג', 'שיעורים מתוך מכפלה סקלרית ורכיבים', 'vectors/02-dot-product/01-definition-and-angle', 'vectors/03-lines-and-planes/01-coordinates'],
      ['ד', 'נפח פירמידה עם גובה מאונך', 'vectors/05-distances/06-volume', 'space/02-areas-and-volumes/04-from-angle-to-volume'],
      ['ה', 'מצב הדדי בין שני ישרים', 'vectors/04-relations-and-angles/01-two-lines', 'vectors/01-geometric-vectors/04-parallel-and-collinear'],
    ] },
    { n: 3, topic: 'complex-sequences', level: 3, asks: 'סדרה הנדסית: מנה מתוך שני קשרים בין איברים, איברים ממשיים ומדומים וסכום של 64 איברים', parts: [
      ['א', 'שתי מנות אפשריות מתוך קשר בין איברים', 'complex-sequences/01-spirals/03-find-q', 'complex-sequences/01-spirals/02-general-term', 'sequences/01-basics/03-two-terms'],
      ['ב', 'איבר ראשון מתוך משוואה עם צמוד', 'complex/06-equations/02-conjugate-equations', 'complex/03-polar-form/02-to-algebraic'],
      ['ג', 'איבר ממשי או מדומה לפי מקומו בסדרה', 'complex-sequences/01-spirals/05-real-or-imaginary', 'complex-sequences/01-spirals/02-general-term'],
      ['ד', 'סכום אחרי חלוקה במודול: סדרה על מעגל היחידה', 'complex-sequences/04-exam-strategy/03-derived-sequences', 'complex-sequences/02-sums/02-zero-sum', 'complex-sequences/02-sums/01-finite-sum'],
    ] },
    { n: 4, topic: 'exp-log', level: 3, asks: 'מנה של ln עם פרמטר, ln של הפונקציה ותכונות של אינטגרל', parts: [
      ['א', 'תחום, אסימפטוטות, ירידה וסקיצה עם פרמטר', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/01-asymptotes', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/03-sketch', 'exp-log/02-logarithmic/04-combined'],
      ['ב', 'סימנים של הפונקציה והנגזרת קובעים אם יש פתרון', 'exp-log/05-derivative-graphs/03-combined', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ג', 'ln של הפונקציה: תחום וסקיצה', 'exp-log/03-investigation/08-combined', 'exp-log/02-logarithmic/01-domain'],
      ['ד', 'חוקי לוגריתמים בתוך אינטגרל', 'exp-log/04-integrals/05-without-computing', 'exp-log/02-logarithmic/02-rules-and-equations'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'מנה מעריכית, הפונקציה 1/f, שטח עד לאסימפטוטה ופונקציית שטח צבור', parts: [
      ['א', 'תחום, אסימפטוטות, ירידה וסקיצה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'הפונקציה 1/f ושטח בינה לבין אסימפטוטה', 'exp-log/03-investigation/06-reciprocal', 'exp-log/04-integrals/03-area', 'exp-log/04-integrals/01-basic'],
      ['ג', 'חיתוך של פונקציה עם ההופכית שלה', 'exp-log/01-exponential/01-equations', 'exp-log/03-investigation/06-reciprocal'],
      ['ד', 'קיצון של פונקציה שמוגדרת כאינטגרל', 'exp-log/05-derivative-graphs/03-combined', 'exp-log/04-integrals/05-without-computing'],
    ] },
  ]),
  ...paper('572', 2023, 6, [2,3,3,4,4], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'אליפסה ופרבולה עם מוקד משותף, מעגל שמשיק לישר והשוואת היקפים', parts: [
      ['א', 'מוקדי אליפסה עם פרמטר', 'analytic/03-ellipse/02-canonical-equation'],
      ['ב', 'מדריך הפרבולה ונקודה לפי מרחק מהמוקד', 'analytic/02-parabola/01-definition', 'analytic/02-parabola/02-find-p'],
      ['ג', 'מעגל לפי קוטר ותנאי השקה לישר', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/03-circle-equation', 'analytic/01-line-and-circle/04-tangent-at-point'],
      ['ד', 'היקף משולש המוקדים', 'analytic/03-ellipse/04-focal-triangle', 'analytic/03-ellipse/01-definition'],
    ] },
    { n: 2, topic: 'vectors', level: 3, asks: 'קובייה: אלכסון שמאונך למישור, מפגש תיכונים, שיעורים ומישור דרך ישר חיתוך', parts: [
      ['א', 'ישר שמאונך למישור לפי מכפלה סקלרית', 'vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/02-dot-product/03-perpendicular-vectors'],
      ['ב', 'וקטור למפגש תיכונים ונקודות על ישר אחד', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/01-geometric-vectors/03-divide-segment'],
      ['ג', 'שיעורי קודקודים לפי ניצבות ואורכים', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/02-dot-product/02-length', 'vectors/03-lines-and-planes/07-solid-in-axes'],
      ['ד', 'ישר חיתוך של שני מישורים', 'vectors/04-relations-and-angles/03-two-planes', 'vectors/03-lines-and-planes/02-parametric-line'],
      ['ה', 'מישור שמכיל ישר ומקביל לציר', 'vectors/03-lines-and-planes/06-plane-through-lines', 'vectors/03-lines-and-planes/03-parametric-plane'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'משוואה ממעלה 6, שטח משולש, מודול וזווית, והחזקה הקטנה ביותר שהיא מדומה', parts: [
      ['א', 'משוואה עם הופכי שהופכת לשורשי יחידה', 'complex/06-equations/04-substitution', 'complex/05-roots/04-roots-of-unity', 'complex/05-roots/01-nth-roots'],
      ['ב', 'שטח משולש שקודקודיו כפולות של מספר אחד', 'complex/02-gauss-plane/04-areas', 'complex/02-gauss-plane/05-rotation-by-i', 'complex/04-de-moivre/03-real-or-imaginary'],
      ['ג', 'מודול וזווית של ביטוי מורכב', 'complex/03-polar-form/01-to-polar', 'complex/03-polar-form/03-product-and-quotient'],
      ['ד', 'החזקה הראשונה שהיא מדומה טהורה ומחוץ למעגל', 'complex/04-de-moivre/03-real-or-imaginary', 'complex/04-de-moivre/02-high-powers', 'complex/02-gauss-plane/03-conjugate-symmetry'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'חזקה של מעריכית לפי זוגיות n, שטח בין גרפים וערך מוחלט', parts: [
      ['א', 'אסימפטוטה וקיצון לפי זוגיות המעריך', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/01-exponential/02-derivative'],
      ['ב', 'נקודות חיתוך ושטח בין שני גרפים', 'exp-log/01-exponential/01-equations', 'exp-log/04-integrals/03-area', 'exp-log/04-integrals/01-basic'],
      ['ג', 'ערך מוחלט: קיצון ומספר חיתוכים עם ישר אופקי', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/03-investigation/03-sketch'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'ln ועוד 1/x, שהיא חלק מהנגזרת של פונקציה שנייה, וקעירות', parts: [
      ['א', 'תחום, קיצון וסקיצה', 'exp-log/02-logarithmic/01-domain', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'עלייה, ירידה וקעירות בעזרת הסעיף הקודם', 'exp-log/03-investigation/02-extrema', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ג', 'שטח עם מנה של ln ו־x', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area'],
    ] },
  ]),
  ...paper('572', 2023, 1, [2,3,3,4,5], [2,2,2,3,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'אליפסה שמוקדיה וקודקודיה יוצרים ריבוע, מעגל מהגדרת האליפסה ומתיחה של מעגל לאליפסה', parts: [
      ['א', 'פרמטר מתוך ריבוע שנוצר ממוקדים וקודקודים', 'analytic/03-ellipse/02-canonical-equation', 'analytic/03-ellipse/04-focal-triangle'],
      ['ב', 'מעגל כמקום גאומטרי מתוך סכום מרחקים קבוע', 'analytic/03-ellipse/01-definition', 'analytic/05-loci/03-by-definition', 'analytic/05-loci/05-moving-point'],
      ['ג', 'הזזה ומתיחה של מעגל', 'analytic/03-ellipse/05-stretch-and-shift'],
      ['ד', 'שטח מקסימלי של משולש חסום באליפסה', 'analytic/03-ellipse/04-focal-triangle', 'analytic/03-ellipse/06-combined'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'שני מישורים עם פרמטר: ישר חיתוך, זווית ביניהם ושטח משולש', parts: [
      ['א', 'הוכחה שהמישורים נחתכים', 'vectors/04-relations-and-angles/03-two-planes'],
      ['ב', 'פרמטר מתוך כיוון ישר החיתוך, הצגתו וזווית בין המישורים', 'vectors/04-relations-and-angles/03-two-planes', 'vectors/04-relations-and-angles/06-angle-between-planes', 'vectors/03-lines-and-planes/02-parametric-line'],
      ['ג', 'חיתוך עם צירים ומישורי צירים, ושטח משולש', 'vectors/04-relations-and-angles/02-line-and-plane', 'vectors/02-dot-product/02-length', 'vectors/02-dot-product/01-definition-and-angle'],
    ] },
    { n: 3, topic: 'complex', level: 3, asks: 'שורשים מסדר 6, אותה משוואה אחרי הזזה, משושה משוכלל ויחס שטחים', parts: [
      ['א', 'פתרון של משוואה ממעלה 6', 'complex/05-roots/01-nth-roots'],
      ['ב', 'משוואה מוזזת: אותם פתרונות, מרכז אחר', 'complex/05-roots/01-nth-roots', 'complex/05-roots/03-polygon-to-equation', 'complex/07-loci/01-circle', 'complex/05-roots/02-regular-polygon'],
      ['ג', 'סוג מרובע ויחס שטחים', 'complex/02-gauss-plane/04-areas', 'complex/05-roots/02-regular-polygon'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'שתי מנות מעריכיות עם אותו מכנה: התאמת גרפים, סימן של אינטגרל ושטח', parts: [
      ['א', 'תחום, אסימפטוטות, עלייה וירידה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema'],
      ['ב,ג', 'חיתוך והתאמה של חלקי גרפים', 'exp-log/01-exponential/01-equations', 'exp-log/03-investigation/03-sketch'],
      ['ד', 'סימן של אינטגרל בלי לחשב', 'exp-log/04-integrals/05-without-computing'],
      ['ה', 'שטח בין גרפים עם נגזרת פנימית', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'x כפול ln של ריבוע: אי־זוגיות, הפונקציה 1/f ופונקציה קדומה', parts: [
      ['א', 'תחום, חיתוך והוכחת אי־זוגיות', 'exp-log/02-logarithmic/01-domain', 'exp-log/02-logarithmic/02-rules-and-equations', 'exp-log/03-investigation/04-symmetry-and-absolute'],
      ['ב', 'קיצון, פיתול וסקיצה', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'הפונקציה 1/f ומספר החיתוכים איתה', 'exp-log/03-investigation/06-reciprocal'],
      ['ד', 'קדומה לשבר עם x ו־ln במכנה', 'exp-log/04-integrals/02-inner-derivative'],
    ] },
  ]),
  ...paper('582', 2022, 8, [2,3,4,5,6], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'מעגלים דרך מיתר משותף, אליפסה לפי מוקדים וציר ראשי ויחס שטחים', parts: [
      ['א', 'מרכזי מעגלים עם מיתר משותף: אנך אמצעי', 'analytic/05-loci/03-by-definition', 'analytic/01-line-and-circle/01-line-equation'],
      ['ב', 'מרכז ורדיוס לפי סימטריה של נקודות החיתוך', 'analytic/01-line-and-circle/07-circle-from-conditions'],
      ['ג', 'אליפסה מתוך מוקדים וציר ראשי', 'analytic/03-ellipse/03-find-equation'],
      ['ד', 'מיתרים דרך המוקד ויחס שטחים', 'analytic/03-ellipse/02-canonical-equation', 'analytic/03-ellipse/06-combined'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'פירמידה עם שלושה מקצועות שווים ומאונכים: גובה, מפגש תיכונים, נפחים ומישור', parts: [
      ['א', 'תנאי לישר שמאונך למישור', 'vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/02-dot-product/03-perpendicular-vectors'],
      ['ב', 'וקטור למפגש תיכונים', 'vectors/01-geometric-vectors/03-divide-segment', 'vectors/01-geometric-vectors/02-basis-in-solid'],
      ['ג', 'נקודה על הגובה לפי יחס נפחים', 'vectors/05-distances/06-volume', 'vectors/01-geometric-vectors/01-add-and-scale'],
      ['ד,ה,ו', 'הצגת הישר והמישור, ופרמטר מתוך נפח', 'vectors/03-lines-and-planes/02-parametric-line', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/05-distances/06-volume', 'vectors/03-lines-and-planes/07-solid-in-axes'],
    ] },
    { n: 3, topic: 'complex', level: 3, asks: 'מנה של מספר והצמוד שלו, סכום מודולים, משוואה ממעלה 9 ושטח מרובע', parts: [
      ['א', 'זווית מתוך מנה של מספר והצמוד', 'complex/03-polar-form/03-product-and-quotient', 'complex/03-polar-form/01-to-polar'],
      ['ב', 'מודול של מכפלה ומנה', 'complex/03-polar-form/03-product-and-quotient', 'complex/06-equations/03-modulus-equations'],
      ['ג', 'בדיקה שמספר הוא פתרון של משוואה ממעלה 9', 'complex/05-roots/01-nth-roots', 'complex/04-de-moivre/01-theorem'],
      ['ד', 'מספרים צמודים כבסיס של משולש ושטח מרובע', 'complex/02-gauss-plane/03-conjugate-symmetry', 'complex/02-gauss-plane/04-areas'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'פולינום כפול מעריכית: קיצון, שטח של הנגזרת ונקודות פיתול של הקדומה', parts: [
      ['א', 'סימן ונקודות קיצון', 'exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/02-extrema'],
      ['ב', 'שטח בין גרף הנגזרת לציר', 'exp-log/05-derivative-graphs/02-area-under-derivative'],
      ['ג,ד', 'סקיצה, ומספר נקודות הפיתול של הקדומה', 'exp-log/03-investigation/03-sketch', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ה', 'מציאת הקדומה לפי נקודה', 'exp-log/04-integrals/02-inner-derivative'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'פונקציה אי־זוגית לפי תכונות, ln של הפונקציה ואינטגרל של פונקציה זוגית', parts: [
      ['א', 'סקיצה לפי תכונות', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/05-derivative-graphs/03-combined'],
      ['ב', 'ln של הפונקציה: תחום, אסימפטוטות וחיתוכים לפי פרמטר', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/08-combined', 'exp-log/05-derivative-graphs/03-combined'],
      ['ג', 'קדומה עם ln וזוגיות שלה', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/03-investigation/04-symmetry-and-absolute'],
      ['ד', 'סימטריה באינטגרל', 'exp-log/04-integrals/05-without-computing'],
    ] },
  ]),
  ...paper('582', 2022, 6, [2,3,3,4,5], [2,2,2,3,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'שני מעגלים שמשיקים מבחוץ וכל המשיקים המשותפים שלהם', parts: [
      ['א', 'רדיוסים ומרכז מתוך השקה חיצונית', 'analytic/01-line-and-circle/06-two-circles'],
      ['ב,ג', 'המשיק בנקודה המשותפת', 'analytic/01-line-and-circle/04-tangent-at-point', 'analytic/01-line-and-circle/06-two-circles'],
      ['ד', 'משיק משותף לשני מעגלים בעזרת מרחק מישר', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/05-tangent-from-point'],
      ['ה', 'הזזה או היפוך של זוג המעגלים', 'analytic/03-ellipse/05-stretch-and-shift', 'analytic/01-line-and-circle/06-two-circles'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'ריבוע במרחב, פירמידה לפי נפח וזווית בין מישורים', parts: [
      ['א,ב', 'מישור דרך שלוש נקודות ונקודה רביעית בו', 'vectors/03-lines-and-planes/05-switching-forms', 'vectors/03-lines-and-planes/04-plane-equation'],
      ['ג', 'הוכחה שמרובע הוא ריבוע', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/02-dot-product/02-length', 'vectors/03-lines-and-planes/01-coordinates'],
      ['ד', 'קודקוד על ישר לפי נפח', 'vectors/05-distances/06-volume', 'vectors/05-distances/01-point-to-plane', 'vectors/03-lines-and-planes/02-parametric-line'],
      ['ה', 'זווית בין מישורים בעזרת ישר מאונך', 'vectors/04-relations-and-angles/06-angle-between-planes', 'vectors/04-relations-and-angles/05-angle-line-plane'],
    ] },
    { n: 3, topic: 'complex', level: 3, asks: 'משוואה עם צמוד, ריבוע חסום במעגל וכפל שונה לכל אלכסון', parts: [
      ['א', 'הפרדה לחלק ממשי וחלק מדומה במשוואה עם צמוד', 'complex/06-equations/02-conjugate-equations', 'complex/01-algebraic-form/04-equate-parts', 'complex/07-loci/01-circle'],
      ['ב,ג', 'ריבוע שמרכזו בראשית: כפל ב־i', 'complex/02-gauss-plane/05-rotation-by-i', 'complex/02-gauss-plane/04-areas', 'complex/05-roots/02-regular-polygon'],
      ['ד', 'כפל כל אלכסון במספר אחר: מקבילית', 'complex/03-polar-form/05-rotation-by-angle', 'complex/03-polar-form/06-ratio-and-angle'],
      ['ה', 'שטח מקבילית לפי אלכסונים וזווית', 'complex/02-gauss-plane/04-areas', 'complex/03-polar-form/05-rotation-by-angle'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'פולינום כפול מעריכית שמופיע בנגזרת של מנה: מספר נקודות קיצון ושטח', parts: [
      ['א', 'אסימפטוטה, קיצון וסקיצה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'אסימפטוטות של מנה והוכחת צורת הנגזרת', 'exp-log/03-investigation/01-asymptotes', 'exp-log/01-exponential/02-derivative'],
      ['ג,ד', 'קיצון של פונקציה אחת מתוך הגרף של אחרת', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/05-derivative-graphs/03-combined'],
      ['ה', 'אינטגרל של נגזרת המכנה חלקי המכנה', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'קווית ועוד ln, גרף הנגזרת ומעריכית של הפונקציה', parts: [
      ['א', 'תחום, אסימפטוטות, קיצון וסקיצה', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/01-asymptotes', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'חקירת הנגזרת וסקיצה שלה', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ג', 'מעריכית של הפונקציה: אותם תחומי עלייה', 'exp-log/03-investigation/08-combined', 'exp-log/05-derivative-graphs/03-combined'],
      ['ד', 'שטח של נגזרת כפול מעריכית', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area', 'exp-log/04-integrals/06-combined'],
    ] },
  ]),
  ...paper('582', 2022, 2, [2,2,3,4,4], null, [
    { n: 1, topic: 'analytic', level: 2, asks: 'מעגל חסום במשולש לפי מרחקים שווים מהצלעות, ומעגל חוסם', parts: [
      ['א', 'מרכז על ישר נתון ובמרחק שווה משתי צלעות', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/01-line-and-circle/02-point-line-distance'],
      ['ב', 'הצלע השלישית כמשיק מנקודה מחוץ למעגל', 'analytic/01-line-and-circle/05-tangent-from-point', 'analytic/01-line-and-circle/01-line-equation'],
      ['ג', 'מרכז המעגל החוסם ומרחק בין המרכזים', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/01-line-and-circle/01-line-equation'],
    ] },
    { n: 2, topic: 'vectors', level: 3, asks: 'מנסרה שבסיסה מעוין: אנך למישור, נפח ושיעורי עקב האנך', parts: [
      ['א,ב', 'הבעת וקטור ומציאת פרמטר מתוך ניצבות', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/02-dot-product/05-foot-of-perpendicular'],
      ['ג', 'גובה ונפח מנסרה', 'space/02-areas-and-volumes/01-prism', 'space/02-areas-and-volumes/03-trig-in-the-base', 'vectors/02-dot-product/02-length'],
      ['ד', 'שיעורי נקודה לפי צירוף וקטורים', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/03-lines-and-planes/07-solid-in-axes'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'ריבוע של ביטוי מוזז, שני מעגלים במישור גאוס ושורשים שלישיים', parts: [
      ['א', 'שורש ריבועי של מספר מרוכב אחרי הזזה', 'complex/01-algebraic-form/05-square-root', 'complex/05-roots/01-nth-roots'],
      ['ב', 'שני מעגלים לפי מרחק קבוע', 'complex/07-loci/01-circle'],
      ['ג', 'מכפלת מספר בצמוד שלו ושורשים מסדר 3', 'complex/02-gauss-plane/03-conjugate-symmetry', 'complex/05-roots/01-nth-roots'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'קווית חלקי ביטוי עם ln ופרמטר, הפונקציה 1/f ושטח', parts: [
      ['א', 'תחום, קיצון וסקיצה עם ln במכנה', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/07-log-in-denominator', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'הפונקציה 1/f: קיצון וסקיצה', 'exp-log/03-investigation/06-reciprocal'],
      ['ג', 'פרמטר מתוך שטח', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/06-combined'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'ביטוי ריבועי בחזקה עם בסיס 3, ln של הפונקציה והסבר לאי־שוויון של אינטגרל', parts: [
      ['א,ב', 'אסימפטוטות, קיצון ופרמטר מתוך השקה לציר', 'exp-log/01-exponential/01-equations', 'exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/01-exponential/04-combined'],
      ['ג', 'סקיצה של הפונקציה ושל ln שלה', 'exp-log/03-investigation/03-sketch', 'exp-log/03-investigation/08-combined'],
      ['ד', 'הערכת אינטגרל לפי ערך מקסימלי', 'exp-log/04-integrals/05-without-computing', 'exp-log/02-logarithmic/02-rules-and-equations'],
    ] },
  ]),
  ...paper('582', 2022, 1, [2,2,3,4,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'פרבולה ואליפסה עם מוקד משותף, חיתוכים וארבע נקודות על מעגל אחד', parts: [
      ['א', 'משוואות פרבולה ואליפסה מתוך מוקד וציר ראשי', 'analytic/02-parabola/02-find-p', 'analytic/03-ellipse/03-find-equation'],
      ['ב,ג', 'חיתוך עם המדריך ומיתר דרך המוקד', 'analytic/02-parabola/01-definition', 'analytic/02-parabola/04-parabola-and-line', 'analytic/03-ellipse/02-canonical-equation'],
      ['ד', 'טרפז שווה שוקיים חסום במעגל ומציאת המרכז', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/02-parabola/06-combined'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'שני מישורים בזווית 45°, אורך אנך, ישר חיתוך ושטח משולש', parts: [
      ['א', 'פרמטר מתוך זווית בין מישורים', 'vectors/04-relations-and-angles/06-angle-between-planes', 'vectors/04-relations-and-angles/07-unknown-length'],
      ['ב', 'מרחק נקודה ממישור', 'vectors/05-distances/01-point-to-plane'],
      ['ג', 'הצגה פרמטרית של ישר החיתוך', 'vectors/04-relations-and-angles/03-two-planes', 'vectors/03-lines-and-planes/02-parametric-line'],
      ['ד', 'משולש ישר זווית שנוצר משני מישורים', 'vectors/05-distances/03-point-to-line', 'vectors/04-relations-and-angles/06-angle-between-planes'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'מספרים צמודים עם פרמטר, חזקות ממשיות ומדומות ומעגל שמכיל את כולן', parts: [
      ['א', 'תנאי שמספרים צמודים: השוואת חלקים', 'complex/01-algebraic-form/04-equate-parts', 'complex/02-gauss-plane/03-conjugate-symmetry'],
      ['ב', 'חזקות 4n ו־4n+2: מתי ממשי ומתי מדומה', 'complex/04-de-moivre/03-real-or-imaginary', 'complex/04-de-moivre/02-high-powers', 'complex/01-algebraic-form/01-powers-of-i'],
      ['ג', 'מעגל שמרכזו על הציר הממשי ועובר בכל הנקודות', 'complex/07-loci/01-circle', 'complex-sequences/01-spirals/06-rays-and-polygons'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'ביטוי ריבועי במעריכית, 1 חלקי הפונקציה ועוד 1 ואינטגרל מקסימלי', parts: [
      ['א,ב', 'קבוע מתוך אסימפטוטה, חיתוכים, קיצון וסקיצה', 'exp-log/01-exponential/04-combined', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ג,ד', 'הפונקציה 1/f ועוד קבוע', 'exp-log/03-investigation/06-reciprocal', 'exp-log/03-investigation/05-transformations'],
      ['ה', 'מתי אינטגרל עם גבול משתנה הוא מקסימלי', 'exp-log/04-integrals/05-without-computing', 'exp-log/05-derivative-graphs/03-combined'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'מנה של ln בריבוע: אסימפטוטות, התאמת גרף ומלבן מתחת לגרף', parts: [
      ['א', 'תחום עם שתי הגבלות, אסימפטוטות, עלייה וירידה', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/07-log-in-denominator', 'exp-log/03-investigation/01-asymptotes', 'exp-log/02-logarithmic/03-derivative'],
      ['ב,ג', 'התאמת גרף ומספר פתרונות של משוואה', 'exp-log/03-investigation/03-sketch'],
      ['ד', 'שטח מלבן שקודקודיו על הגרף', 'exp-log/03-investigation/08-combined', 'exp-log/03-investigation/06-reciprocal'],
    ] },
  ]),
  ...paper('582', 2021, 9, [2,3,3,4,5], null, [
    { n: 1, topic: 'analytic', level: 2, asks: 'אנך אמצעי עם פרמטר, שני מעגלים עם משיקים משותפים', parts: [
      ['א', 'מרחקים שווים משתי נקודות: ישר', 'analytic/05-loci/01-condition-to-equation', 'analytic/01-line-and-circle/01-line-equation'],
      ['ב', 'פרמטר מתוך ניצבות', 'analytic/01-line-and-circle/01-line-equation'],
      ['ג', 'מעגלים שמשיקים לשני ישרים מאונכים', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/06-two-circles'],
      ['ד', 'משיק משותף נוסף לפי סימטריה', 'analytic/01-line-and-circle/05-tangent-from-point', 'analytic/01-line-and-circle/02-point-line-distance'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'מנסרה משולשת: פרמטר מתוך ניצבות, מישור, זווית ומרכז המעגל החוסם', parts: [
      ['א', 'פרמטר מתוך שתי מכפלות סקלריות', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/02-dot-product/04-perpendicular-to-plane'],
      ['ב', 'מישור הבסיס העליון', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/04-relations-and-angles/01-two-lines', 'vectors/03-lines-and-planes/01-coordinates'],
      ['ג', 'זווית בין וקטורים', 'vectors/02-dot-product/01-definition-and-angle'],
      ['ד', 'מרכז מעגל חוסם במשולש ישר זווית: אמצע היתר', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/01-geometric-vectors/03-divide-segment'],
    ] },
    { n: 3, topic: 'complex', level: 3, asks: 'משוואה ריבועית עם מקדמים מרוכבים, שורשים שלישיים והזזה של משולש', parts: [
      ['א', 'משוואה ריבועית עם מקדמים מרוכבים', 'complex/06-equations/01-complex-quadratic', 'complex/01-algebraic-form/05-square-root'],
      ['ב', 'סימן של אגף ימין לפי פתרון אחד ידוע', 'complex/05-roots/03-polygon-to-equation', 'complex/04-de-moivre/01-theorem'],
      ['ג,ד', 'שורשים שלישיים וסרטוט המשולש', 'complex/05-roots/01-nth-roots', 'complex/05-roots/02-regular-polygon'],
      ['ה', 'הזזה כך שהמעגל החוסם עובר בראשית', 'complex/05-roots/03-polygon-to-equation', 'complex/07-loci/01-circle'],
    ] },
    { n: 4, topic: 'exp-log', level: 1, asks: 'מנה של סכום והפרש מעריכיות: אי־זוגיות, סקיצה ושטח עם ישר', parts: [
      ['א,ב', 'אסימפטוטות, עלייה, אי־זוגיות וסקיצה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'שטח בין גרף לישר, נגזרת פנימית', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area', 'exp-log/04-integrals/05-without-computing'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'x כפול ln בחזקת n לפי זוגיות, התאמת גרפים ושטח', parts: [
      ['א', 'עלייה וקיצון לפי זוגיות n', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/08-combined'],
      ['ב', 'התאמת גרפים', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'סקיצה של 1/f', 'exp-log/03-investigation/06-reciprocal', 'exp-log/03-investigation/07-log-in-denominator'],
      ['ד', 'אינטגרל שבו 1/x הוא נגזרת פנימית', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area'],
    ] },
  ]),
  ...paper('582', 2021, 8, [2,3,3,4,5], [2,2,2,3,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'פרבולה ומעגל עם פרמטר, ומקום גאומטרי לפי אורך משיק ומרחק מישר', parts: [
      ['א,ב', 'חיתוך פרבולה ומעגל וישר דרך שתי נקודות', 'analytic/02-parabola/05-parabola-and-circle', 'analytic/01-line-and-circle/01-line-equation'],
      ['ג', 'מרכז ורדיוס, ופרמטר מתוך אורך אנך', 'analytic/01-line-and-circle/03-circle-equation', 'analytic/01-line-and-circle/02-point-line-distance'],
      ['ד', 'אורך משיק שווה למרחק מישר', 'analytic/01-line-and-circle/05-tangent-from-point', 'analytic/05-loci/04-tangents-and-bisectors', 'analytic/05-loci/01-condition-to-equation'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'משולש: מפגש קטעים בווקטורים, מישור שחותך את הצירים ונפח פירמידה', parts: [
      ['א', 'נקודת חיתוך של שני קטעים', 'vectors/01-geometric-vectors/05-segments-intersection', 'vectors/01-geometric-vectors/03-divide-segment'],
      ['ב', 'שיעורי נקודות על צלעות', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/01-geometric-vectors/03-divide-segment'],
      ['ג', 'מישור דרך הראשית ושתי נקודות', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/03-lines-and-planes/05-switching-forms'],
      ['ד', 'נפח פירמידה', 'vectors/05-distances/06-volume', 'vectors/05-distances/01-point-to-plane'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'משוואה דו־ריבועית, מלבן ומשוואה עם שורשים מדומים', parts: [
      ['א', 'הצבה במשוואה דו־ריבועית', 'complex/06-equations/04-substitution', 'complex/05-roots/01-nth-roots', 'complex/01-algebraic-form/05-square-root'],
      ['ב', 'שטח של מלבן שקודקודיו הפתרונות', 'complex/02-gauss-plane/04-areas', 'complex/06-equations/05-conjugate-roots'],
      ['ג,ד', 'מתי משוואה עם מקדמים ממשיים נותנת פתרונות מדומים', 'complex/06-equations/05-conjugate-roots', 'complex/06-equations/04-substitution'],
      ['ה', 'פרמטר לפי רדיוס של מעגל', 'complex/07-loci/01-circle', 'complex/06-equations/03-modulus-equations'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'מעריכית שבמעריך שלה ביטוי ריבועי, הזזה לפונקציה זוגית ושטח של הנגזרת', parts: [
      ['א', 'חיתוכים, אסימפטוטה וקיצון', 'exp-log/01-exponential/01-equations', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'הזזה וזוגיות', 'exp-log/03-investigation/05-transformations', 'exp-log/03-investigation/04-symmetry-and-absolute'],
      ['ג', 'קיצון הנגזרת הוא פיתול הפונקציה', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/03-investigation/02-extrema'],
      ['ד', 'שטח של גרף הנגזרת', 'exp-log/05-derivative-graphs/02-area-under-derivative'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'ln של פולינום עם פרמטר: תחום, קיצון ומספר חיתוכים', parts: [
      ['א', 'סימן וסקיצה של פולינום', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'ln של הפונקציה: תחום, אסימפטוטות וקיצון', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/08-combined', 'exp-log/03-investigation/01-asymptotes'],
      ['ג', 'טווח פרמטר לחיתוך יחיד', 'exp-log/02-logarithmic/04-combined', 'exp-log/05-derivative-graphs/03-combined'],
      ['ד', 'הגרף כשהפרמטר אפס', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/03-investigation/03-sketch'],
    ] },
  ]),
  ...paper('582', 2021, 6, [2,3,3,4,4], [2,2,2,3,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'שתי פרבולות מוזזות כמקומות גאומטריים ומרובע שנוצר מהן', parts: [
      ['א,ב', 'מרחק שווה מנקודה ומישר: פרבולה מוזזת', 'analytic/05-loci/03-by-definition', 'analytic/05-loci/01-condition-to-equation', 'analytic/02-parabola/01-definition'],
      ['ג', 'פרמטר ונקודות חיתוך', 'analytic/02-parabola/04-parabola-and-line', 'analytic/05-loci/02-recognise-curve'],
      ['ד', 'סוג המרובע ושטחו', 'analytic/01-line-and-circle/08-combined', 'analytic/01-line-and-circle/01-line-equation'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'פירמידה שבסיסה מעוין: ניצבות, עקב אנך ומישור פאה', parts: [
      ['א', 'הבעת וקטורים עם פרמטר', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/03-divide-segment'],
      ['ב', 'הוכחת ניצבות ועקב הגובה', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/02-dot-product/04-perpendicular-to-plane', 'space/01-angles-in-solids/05-foot-of-height'],
      ['ג', 'שיעורי קודקודים לפי אורך וזווית', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/02-dot-product/02-length', 'vectors/03-lines-and-planes/07-solid-in-axes'],
      ['ד', 'מישור דרך שלוש נקודות', 'vectors/03-lines-and-planes/05-switching-forms', 'vectors/03-lines-and-planes/04-plane-equation'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'שורשים רביעיים, סיבוב הריבוע ומשוואה אחת לכל הקודקודים', parts: [
      ['א,ב', 'שורשים רביעיים וסרטוט', 'complex/05-roots/01-nth-roots', 'complex/05-roots/02-regular-polygon'],
      ['ג', 'כפל במספר על מעגל היחידה: סיבוב', 'complex/03-polar-form/05-rotation-by-angle'],
      ['ד', 'n ו־c במשוואה שכל המספרים פותרים', 'complex/05-roots/03-polygon-to-equation', 'complex/05-roots/04-roots-of-unity', 'complex-sequences/03-roots-as-sequence/01-solutions-as-terms'],
      ['ה', 'שטח מצולע משוכלל', 'complex/05-roots/02-regular-polygon'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'מעריכית עם פרמטר, הפונקציה 1/f, גרף הנגזרת ושטח', parts: [
      ['א', 'אסימפטוטות וירידה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/02-extrema'],
      ['ב', 'הפונקציה 1/f וסקיצה לפי נקודת פיתול', 'exp-log/03-investigation/06-reciprocal', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'קיצון הנגזרת וסקיצה שלה', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ד', 'שטח בין גרף הנגזרת לישר', 'exp-log/05-derivative-graphs/02-area-under-derivative', 'exp-log/04-integrals/03-area'],
    ] },
    { n: 5, topic: 'exp-log', level: 3, asks: 'ln של פונקציה רציונלית, ואז ln של ln', parts: [
      ['א', 'תחום, צמצום, אסימפטוטות וסקיצה', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/01-asymptotes', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'ln של הפונקציה בלי לגזור מחדש', 'exp-log/03-investigation/08-combined', 'exp-log/05-derivative-graphs/03-combined'],
      ['ג', 'סימן של מכפלה', 'exp-log/02-logarithmic/02-rules-and-equations', 'exp-log/05-derivative-graphs/03-combined'],
    ] },
  ]),
  ...paper('582', 2021, 3, [2,3,3,4,4], [2,2,2,2,2], [
    { n: 1, topic: 'analytic', level: 2, asks: 'פרבולה לפי מרחק מהמוקד, ישר דרך הראשית ומקום גאומטרי של אמצעים', parts: [
      ['א', 'פרמטר לפי מרחק מהמוקד', 'analytic/02-parabola/01-definition', 'analytic/02-parabola/02-find-p'],
      ['ב', 'חיתוך של ישר דרך הראשית עם שתי פרבולות', 'analytic/02-parabola/04-parabola-and-line'],
      ['ג', 'מקום גאומטרי של אמצע קטע עם פרמטר', 'analytic/05-loci/06-two-moving-points', 'analytic/05-loci/07-excluded-points'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'תיבה: פרמטר מתוך זווית ישרה, ישר מאונך למישור ומשוואת מישור', parts: [
      ['א', 'פרמטר מתוך זווית ישרה', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/01-geometric-vectors/02-basis-in-solid'],
      ['ב', 'ישר מאונך למישור וישר מקביל למישור', 'vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/04-relations-and-angles/02-line-and-plane', 'vectors/01-geometric-vectors/06-line-meets-plane'],
      ['ג', 'מישור לפי נורמל ונקודה', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/03-lines-and-planes/01-coordinates'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'משוואה ריבועית עם מקדמים מרוכבים ומצולע משוכלל עם מספר צלעות מינימלי', parts: [
      ['א', 'משוואה ריבועית עם מקדמים מרוכבים', 'complex/06-equations/01-complex-quadratic', 'complex/01-algebraic-form/05-square-root'],
      ['ב', 'מספר הצלעות הקטן ביותר לפי הזוויות', 'complex/05-roots/03-polygon-to-equation', 'complex/05-roots/02-regular-polygon', 'complex/03-polar-form/06-ratio-and-angle'],
      ['ג', 'קודקודי המצולע והמשוואה שלהם', 'complex/05-roots/03-polygon-to-equation', 'complex/05-roots/01-nth-roots'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'סקיצה לפי תכונות ומעריכית של פונקציה פחות הפונקציה', parts: [
      ['א', 'סקיצה וסימן הנגזרת לפי תיאור מילולי', 'exp-log/05-derivative-graphs/03-combined', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/03-investigation/04-symmetry-and-absolute'],
      ['ב', 'חקירה של הרכבה עם פונקציה לא ידועה', 'exp-log/03-investigation/08-combined', 'exp-log/05-derivative-graphs/03-combined', 'exp-log/03-investigation/02-extrema'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'קווית פחות ln עם פרמטר חיובי או שלילי, ושטח שאינו תלוי בפרמטר', parts: [
      ['א,ב', 'תחום וקיצון לפי סימן הפרמטר', 'exp-log/02-logarithmic/01-domain', 'exp-log/02-logarithmic/03-derivative', 'exp-log/02-logarithmic/04-combined'],
      ['ג', 'סקיצה עם שני חיתוכים', 'exp-log/03-investigation/03-sketch', 'exp-log/02-logarithmic/04-combined'],
      ['ד', 'שטח של הנגזרת', 'exp-log/05-derivative-graphs/02-area-under-derivative', 'exp-log/04-integrals/03-area', 'exp-log/02-logarithmic/02-rules-and-equations'],
    ] },
  ]),
  ...paper('582', 2021, 2, [2,2,3,4,4], null, [
    { n: 1, topic: 'analytic', level: 2, asks: 'מיתר בפרבולה: שיפוע לפי שיעורי הקצוות, אמצע המיתר והגדרת הפרבולה', parts: [
      ['א', 'שיפוע מיתר בעזרת סכום שיעורי y ואמצע המיתר', 'analytic/02-parabola/04-parabola-and-line', 'analytic/02-parabola/02-find-p'],
      ['ב', 'המדריך לפי מרחקים שווים, ומשוואת המיתר', 'analytic/02-parabola/01-definition', 'analytic/01-line-and-circle/01-line-equation'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'טרפז שווה שוקיים בווקטורים: זווית 120° ומעגל חוסם', parts: [
      ['א', 'הבעת בסיס ושוק בעזרת אורכים וזווית', 'vectors/01-geometric-vectors/01-add-and-scale', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/02-dot-product/01-definition-and-angle'],
      ['ב', 'רכיב חסר מתוך זווית, וזווית ישרה מול קוטר', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/02-dot-product/01-definition-and-angle', 'vectors/02-dot-product/03-perpendicular-vectors'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'שלושה מספרים על ישר דרך הראשית, מנה ממשית ושטח משולש עם הצמוד', parts: [
      ['א', 'הוספת 180° לזווית נותנת את הנגדי', 'complex/03-polar-form/06-ratio-and-angle', 'complex/03-polar-form/03-product-and-quotient'],
      ['ב', 'הוכחה שמנה של סכום והפרש היא ממשית', 'complex/03-polar-form/06-ratio-and-angle', 'complex/03-polar-form/03-product-and-quotient'],
      ['ג', 'מודול של מספר מתוך יחס נתון', 'complex/02-gauss-plane/03-conjugate-symmetry', 'complex/02-gauss-plane/02-distance'],
      ['ד', 'שטח משולש עם הצמוד בעזרת הזווית', 'complex/02-gauss-plane/04-areas', 'complex/02-gauss-plane/03-conjugate-symmetry', 'complex/03-polar-form/08-combined'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, outside: true, asks: 'מעריכית עם שורש במעריך (ירד במיקוד 2027): קיצון, חיתוך ושטח', parts: [
      ['א', 'תחום הגדרה', 'exp-log/03-investigation/01-asymptotes'],
      ['ב,ג', 'קיצון של הנגזרת וסקיצה של שני גרפים', 'exp-log/03-investigation/02-extrema', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/03-investigation/03-sketch'],
      ['ד', 'פרמטר מתוך שטח בין גרפים', 'exp-log/05-derivative-graphs/02-area-under-derivative', 'exp-log/04-integrals/06-combined'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'זיהוי גרף הפונקציה וגרף הנגזרת, ואז ln של הפונקציה מתוך הגרף', parts: [
      ['א', 'מי הפונקציה ומי הנגזרת', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ב', 'ln של הפונקציה מתוך הגרף: תחום, אסימפטוטות וקיצון', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/08-combined', 'exp-log/05-derivative-graphs/03-combined'],
    ] },
  ]),
  ...paper('582', 2021, 1, [2,3,3,4,4], [2,2,2,3,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'טרפז בין שני ישרים מקבילים, פרבולות לפי מוקד ומדריך ומקום גאומטרי של אמצעים', parts: [
      ['א', 'ישרים מקבילים במרחק נתון', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/01-line-equation'],
      ['ב', 'פרבולה מתוך מוקד ומדריך: שתי אפשרויות', 'analytic/02-parabola/02-find-p', 'analytic/02-parabola/01-definition'],
      ['ג', 'אמצע קטע שקצותיו על שתי פרבולות', 'analytic/05-loci/06-two-moving-points'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'משולש ישר זווית במרחב, מישור, מלבן ופירמידה ישרה עליו', parts: [
      ['א', 'נקודה לפי צירוף וקטורים, ניצבות ומישור', 'vectors/01-geometric-vectors/03-divide-segment', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/03-lines-and-planes/05-switching-forms', 'vectors/03-lines-and-planes/01-coordinates'],
      ['ב', 'אנך למישור דרך מפגש האלכסונים, זווית וסימטריה', 'vectors/03-lines-and-planes/02-parametric-line', 'vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/02-dot-product/01-definition-and-angle', 'vectors/05-distances/02-foot-and-reflection', 'space/01-angles-in-solids/05-foot-of-height'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'שורשים מסדר 6, זוגות נגדיים, סכום אפס ומשוואה אחת ל־12 מספרים', parts: [
      ['א', 'פתרון משוואה ממעלה 6 אחרי חלוקה ב־i', 'complex/05-roots/01-nth-roots', 'complex/01-algebraic-form/01-powers-of-i'],
      ['ב', 'לכל פתרון יש פתרון נגדי', 'complex/05-roots/05-sum-and-product', 'complex/05-roots/02-regular-polygon', 'complex/03-polar-form/06-ratio-and-angle'],
      ['ג', 'סכום אפס נשאר אפס אחרי כפל', 'complex/05-roots/05-sum-and-product', 'complex-sequences/03-roots-as-sequence/02-sum-and-product', 'complex-sequences/02-sums/02-zero-sum'],
      ['ד', 'איחוד שני משושים למשוואה אחת', 'complex/05-roots/03-polygon-to-equation', 'complex/03-polar-form/05-rotation-by-angle'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'קבוע חלקי ביטוי ריבועי במעריכית, חסם לאינטגרל והפונקציה k/f', parts: [
      ['א', 'תחום, אסימפטוטות, קיצון וסקיצה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'חסם לאינטגרל לפי אסימפטוטה', 'exp-log/04-integrals/05-without-computing'],
      ['ג', 'סימן הפרמטר שהופך מקסימום למינימום', 'exp-log/03-investigation/06-reciprocal'],
    ] },
    { n: 5, topic: 'exp-log', level: 3, asks: 'מנה עם ln בחזקה שלישית ופונקציה שמוגדרת כאינטגרל', parts: [
      ['א', 'תחום, אסימפטוטות, ירידה וסקיצה', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/07-log-in-denominator', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'ערך שהפונקציה לא מקבלת', 'exp-log/03-investigation/03-sketch', 'exp-log/03-investigation/01-asymptotes'],
      ['ג', 'מקסימום של פונקציית אינטגרל וחסם לערך שלה', 'exp-log/04-integrals/05-without-computing', 'exp-log/05-derivative-graphs/03-combined'],
    ] },
  ]),
  ...paper('582', 2020, 8, [2,2,3,4,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'מעגל שמשיק לישר ופרבולה כמקום גאומטרי לפי אורך משיק', parts: [
      ['א', 'רדיוס לפי מרחק המרכז מישר', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/04-tangent-at-point'],
      ['ב', 'אורך משיק שווה למרחק מישר', 'analytic/01-line-and-circle/05-tangent-from-point', 'analytic/05-loci/04-tangents-and-bisectors', 'analytic/05-loci/02-recognise-curve'],
      ['ג', 'המרחק הקצר ביותר ופרמטר', 'analytic/02-parabola/01-definition', 'analytic/02-parabola/02-find-p'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'שני ישרים, וקטור נתון ביניהם, מישור הבסיס וזווית', parts: [
      ['א', 'נקודות על שני ישרים לפי וקטור ביניהן', 'vectors/03-lines-and-planes/02-parametric-line', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/05-distances/05-skew-lines'],
      ['ב', 'נקודה על ישר לפי זווית ישרה', 'vectors/02-dot-product/05-foot-of-perpendicular', 'vectors/02-dot-product/03-perpendicular-vectors'],
      ['ג', 'מישור דרך ישר ונקודה', 'vectors/03-lines-and-planes/06-plane-through-lines', 'vectors/03-lines-and-planes/04-plane-equation'],
      ['ד', 'זווית בין ישר לאנך למישור', 'vectors/04-relations-and-angles/05-angle-line-plane', 'vectors/04-relations-and-angles/04-angle-between-lines'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'מצולע של שורשים מסדר n: מציאת n לפי שטח וסיבוב של מלבן', parts: [
      ['א', 'פתרונות של משוואה ממעלה 5', 'complex/05-roots/01-nth-roots'],
      ['ב', 'מספר הצלעות לפי שטח', 'complex/05-roots/02-regular-polygon'],
      ['ג', 'מיון פתרונות לפי רביע', 'complex/03-polar-form/01-to-polar', 'complex/05-roots/01-nth-roots'],
      ['ד', 'זווית סיבוב לפי כיוון הצלעות', 'complex/03-polar-form/05-rotation-by-angle', 'complex/05-roots/03-polygon-to-equation'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'מנה מעריכית עם פרמטר, התאמת הקדומה מתוך גרפים והזזה', parts: [
      ['א,ב', 'פרמטר לפי תחום, אסימפטוטות וסקיצה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/01-exponential/04-combined', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'זיהוי גרף הקדומה', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/05-derivative-graphs/03-combined'],
      ['ד', 'הזזה כך שאסימפטוטה מגיעה לציר', 'exp-log/03-investigation/05-transformations'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'ln של פונקציה שנתונה בגרף, ומרחק אנכי בין שני גרפים', parts: [
      ['א', 'אותן נקודות קיצון לפונקציה ול־ln שלה', 'exp-log/02-logarithmic/03-derivative', 'exp-log/05-derivative-graphs/03-combined'],
      ['ב', 'תחום, אסימפטוטות וסימן מתוך הגרף', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/08-combined', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'מרחק אנכי שווה 1 וקיצון ההפרש', 'exp-log/06-optimization/02-distance', 'exp-log/05-derivative-graphs/03-combined'],
    ] },
  ]),
  ...paper('582', 2020, 6, [2,3,3,4,5], [2,2,2,3,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'גובה באורך קבוע נותן שני ישרים, מעגל משיק ומרובע חסום', parts: [
      ['א', 'ישרים דרך הראשית במרחק נתון מנקודה', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/05-tangent-from-point'],
      ['ב', 'מעגל ונקודות ההשקה', 'analytic/01-line-and-circle/04-tangent-at-point', 'analytic/01-line-and-circle/05-tangent-from-point'],
      ['ג', 'מעגל חוסם לפי זוויות ישרות', 'analytic/01-line-and-circle/07-circle-from-conditions'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'מנסרה משולשת: חיתוך של ישר ומישור בווקטורים ומשוואת מישור', parts: [
      ['א', 'הבעת וקטור בגוף', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/03-divide-segment'],
      ['ב', 'חיתוך של ישר ומישור בעזרת צירוף', 'vectors/01-geometric-vectors/06-line-meets-plane'],
      ['ג', 'מישור לפי נקודה ושני וקטורים, ושיעורי קודקוד', 'vectors/03-lines-and-planes/03-parametric-plane', 'vectors/03-lines-and-planes/05-switching-forms', 'vectors/03-lines-and-planes/01-coordinates'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'מנה ממשית ומכפלה מדומה, משוואה בין חזקות ומשושה משוכלל', parts: [
      ['א', 'זווית מתוך מנה ממשית', 'complex/03-polar-form/06-ratio-and-angle', 'complex/03-polar-form/03-product-and-quotient'],
      ['ב', 'משוואה מהצורה $z^3=w^6$', 'complex/04-de-moivre/02-high-powers', 'complex/05-roots/01-nth-roots'],
      ['ג', 'השלמת שלושה פתרונות למשושה, ומצולעים עם יותר צלעות', 'complex/05-roots/02-regular-polygon', 'complex/05-roots/03-polygon-to-equation'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'ln של ריבוע ועוד 1 עם פרמטר: מתי יש קיצון ומתי יש אסימפטוטה נתונה', parts: [
      ['א', 'תחום, סימן, אסימפטוטה, קיצון לפי הפרמטר וסקיצה', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/01-asymptotes', 'exp-log/02-logarithmic/03-derivative', 'exp-log/02-logarithmic/04-combined', 'exp-log/03-investigation/03-sketch'],
      ['ב,ג', 'פרמטר לפי אסימפטוטה, והמקרה שאין בו קיצון', 'exp-log/02-logarithmic/04-combined', 'exp-log/02-logarithmic/02-rules-and-equations', 'exp-log/03-investigation/08-combined'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'מעריכית כפול קווית: נגזרת מסדר n, שלושה גרפים וקדומה לפי החוקיות', parts: [
      ['א,ב', 'גזירות חוזרות ובדיקת חוקיות', 'exp-log/01-exponential/02-derivative'],
      ['ג', 'חקירה של הנגזרת מסדר n וסקיצה משותפת', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/01-asymptotes', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ד', 'קדומה לפי החוקיות', 'exp-log/04-integrals/04-given-primitive', 'exp-log/04-integrals/01-basic'],
    ] },
  ]),
  ...paper('582', 2020, 1, [2,3,3,4,5], [2,2,2,3,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'אליפסה לפי היקף ושטח של משולש המוקדים, משיק לפרבולה ומפגש תיכונים', parts: [
      ['א,ב', 'היקף ושטח של משולש המוקדים', 'analytic/03-ellipse/04-focal-triangle', 'analytic/03-ellipse/03-find-equation'],
      ['ג', 'משיק לפרבולה וחיתוך עם הציר', 'analytic/02-parabola/02-find-p', 'analytic/02-parabola/03-tangent-at-point'],
      ['ד', 'מקום גאומטרי של מפגש תיכונים', 'analytic/05-loci/05-moving-point'],
    ] },
    { n: 2, topic: 'vectors', level: 3, asks: 'מישור לפי אנך מהראשית, פירמידה ישרה, זווית בין פאה לבסיס ויחס נפחים', parts: [
      ['א', 'מישור לפי נורמל ונקודה', 'vectors/03-lines-and-planes/04-plane-equation'],
      ['ב', 'חיתוך עם הצירים וקודקודים לפי סימטריה', 'vectors/04-relations-and-angles/02-line-and-plane', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/01-geometric-vectors/03-divide-segment'],
      ['ג', 'זווית בין פאה לבסיס', 'vectors/04-relations-and-angles/06-angle-between-planes', 'space/01-angles-in-solids/04-angle-between-planes'],
      ['ד', 'יחס אורכים ויחס נפחים', 'vectors/05-distances/06-volume', 'space/02-areas-and-volumes/06-distance-by-volume'],
    ] },
    { n: 3, topic: 'complex-sequences', level: 2, asks: 'סדרה הנדסית עם מנה מדומה: איבר ראשון מתוך שורשים שלישיים, שטח מרובע ויחס שטחים', parts: [
      ['א', 'שורשים שלישיים', 'complex/05-roots/01-nth-roots'],
      ['ב', 'קשר קבוע בין איברים במרחק 4', 'complex-sequences/01-spirals/02-general-term', 'complex-sequences/01-spirals/06-rays-and-polygons'],
      ['ג', 'ארבעה איברים עוקבים כקודקודים, ושטח המרובע', 'complex-sequences/04-exam-strategy/02-areas', 'complex-sequences/01-spirals/01-rotate-and-stretch', 'complex/02-gauss-plane/04-areas'],
      ['ד', 'יחס שטחים של שתי קבוצות איברים', 'complex-sequences/04-exam-strategy/02-areas', 'complex-sequences/01-spirals/04-moduli'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'מעריכית של פונקציה רציונלית: פרמטרים, סקיצה, ערכים שלא מתקבלים והערכת שטח', parts: [
      ['א,ב', 'תחום ופרמטרים מתוך אסימפטוטה ונקודה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/07-log-in-denominator', 'exp-log/01-exponential/04-combined'],
      ['ג,ד', 'עלייה, סימן, סקיצה וחיתוך עם ישר אופקי', 'exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/03-sketch'],
      ['ה', 'הסבר לחסם על שטח בעזרת משיק ומשולש', 'exp-log/04-integrals/05-without-computing', 'exp-log/01-exponential/03-tangent'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'נתונה רק הנגזרת, עם ln של מינוס x: קעירות, סקיצה ושחזור הפונקציה', parts: [
      ['א', 'תחום, עלייה וקעירות מתוך הנגזרת', 'exp-log/02-logarithmic/01-domain', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/03-investigation/02-extrema'],
      ['ב', 'סקיצת הנגזרת', 'exp-log/03-investigation/03-sketch', 'exp-log/03-investigation/01-asymptotes'],
      ['ג', 'שחזור הפונקציה לפי נקודה', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/05-derivative-graphs/03-combined'],
    ] },
  ]),
  ...paper('582', 2019, 8, [2,3,3,4,5], [2,2,2,2,2], [
    { n: 1, topic: 'analytic', level: 2, asks: 'הזזת מעגל, מרכזי מעגלים שמשיקים לו ולציר, ומשיק לפרבולה שהתקבלה', parts: [
      ['א', 'הזזה עד השקה לציר', 'analytic/03-ellipse/05-stretch-and-shift', 'analytic/01-line-and-circle/03-circle-equation'],
      ['ב', 'מעגלים שמשיקים מבחוץ וגם לציר: פרבולה', 'analytic/05-loci/03-by-definition', 'analytic/01-line-and-circle/06-two-circles'],
      ['ג', 'משיק לפרבולה עם פרמטר', 'analytic/02-parabola/03-tangent-at-point'],
      ['ד', 'נקודות השקה של מעגלים', 'analytic/01-line-and-circle/06-two-circles', 'analytic/01-line-and-circle/04-tangent-at-point'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'פירמידה ריבועית: מקבילות לפאה, זווית של 45° ונפח', parts: [
      ['א,ב', 'הבעת וקטור ופרמטר מתוך מקבילות למישור', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/03-divide-segment', 'vectors/01-geometric-vectors/06-line-meets-plane'],
      ['ג', 'פרמטר מתוך זווית בין ישר למישור', 'vectors/04-relations-and-angles/05-angle-line-plane', 'vectors/04-relations-and-angles/07-unknown-length'],
      ['ד', 'נפח פירמידה לפי נקודה על מקצוע', 'vectors/05-distances/06-volume', 'space/02-areas-and-volumes/07-similar-solids'],
    ] },
    { n: 3, topic: 'complex-sequences', level: 3, asks: 'סדרה עם מנה iz: נוסחת הסכום פותרת משוואה ממעלה 4, ומשולש שווה צלעות', parts: [
      ['א', 'איברי הסדרה ונוסחת הסכום עם מנה מרוכבת', 'complex-sequences/02-sums/01-finite-sum', 'complex-sequences/01-spirals/02-general-term'],
      ['ב', 'משוואת שורשים ופתרון פולינום דרך הסכום, עם פסילת פתרון', 'complex-sequences/03-roots-as-sequence/03-polynomial-by-sum', 'complex/05-roots/01-nth-roots', 'complex-sequences/03-roots-as-sequence/01-solutions-as-terms'],
      ['ג', 'סיבוב ב־60° למשולש שווה צלעות', 'complex/03-polar-form/05-rotation-by-angle'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'ln של ביטוי ריבועי עם פרמטר, התאמת גרפים ואינטגרל דרך חוקי לוגריתמים', parts: [
      ['א,ב,ג', 'תחום, חיתוכים וקיצון עם פרמטר', 'exp-log/02-logarithmic/01-domain', 'exp-log/02-logarithmic/02-rules-and-equations', 'exp-log/02-logarithmic/03-derivative', 'exp-log/02-logarithmic/04-combined'],
      ['ד', 'התאמת גרף לפי סימן הפרמטר', 'exp-log/03-investigation/03-sketch', 'exp-log/02-logarithmic/04-combined'],
      ['ה', 'פירוק ln של מכפלה בתוך אינטגרל', 'exp-log/04-integrals/05-without-computing', 'exp-log/02-logarithmic/02-rules-and-equations'],
    ] },
    { n: 5, topic: 'exp-log', level: 3, asks: 'זיהוי הגרפים של f, f\' ו־f\'\', ומרחק אנכי מקסימלי ומינימלי ביניהם', parts: [
      ['א', 'התאמת פונקציה ושתי הנגזרות לגרפים', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/03-investigation/04-symmetry-and-absolute'],
      ['ב', 'קיצון של מרחק אנכי בין גרפים', 'exp-log/06-optimization/02-distance', 'exp-log/03-investigation/02-extrema'],
      ['ג', 'שחזור הפונקציה מהנגזרת', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/04-given-primitive'],
    ] },
  ]),
  ...paper('582', 2019, 6, [2,3,3,4,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'קטע באורך קבוע שמחליק על הצירים: מעגל, ואז אליפסה לפי יחס חלוקה', parts: [
      ['א', 'אמצע קטע שקצותיו נעים על הצירים', 'analytic/05-loci/06-two-moving-points', 'analytic/05-loci/01-condition-to-equation', 'analytic/05-loci/02-recognise-curve'],
      ['ב', 'נקודה שמחלקת את הקטע ביחס t: אליפסה', 'analytic/05-loci/06-two-moving-points', 'analytic/01-line-and-circle/01-line-equation', 'analytic/05-loci/02-recognise-curve'],
      ['ג,ד', 'לאיזה ערך של הפרמטר מתקבל מעגל, או חיתוך נתון', 'analytic/05-loci/02-recognise-curve', 'analytic/03-ellipse/02-canonical-equation'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'קובייה במערכת צירים: ישר שמאונך למישור, נקודת החיתוך ויחס', parts: [
      ['א', 'זווית בין ישרים לפי שיעורי קודקודים', 'vectors/03-lines-and-planes/07-solid-in-axes', 'vectors/04-relations-and-angles/04-angle-between-lines'],
      ['ב', 'ישר שמאונך למישור', 'vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/02-dot-product/03-perpendicular-vectors'],
      ['ג', 'חיתוך ישר ומישור ויחס קטעים', 'vectors/04-relations-and-angles/02-line-and-plane', 'vectors/05-distances/02-foot-and-reflection', 'vectors/01-geometric-vectors/06-line-meets-plane'],
      ['ד', 'נקודה על קטע', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/01-geometric-vectors/03-divide-segment'],
    ] },
    { n: 3, topic: 'complex-sequences', level: 3, asks: 'מספרים על מעגל היחידה, וסדרה שהאיבר הראשון שלה הופכי לשני וסכום חמישה איברים מתאפס', parts: [
      ['א', 'תכונות של צמוד, מודול והופכי', 'complex/01-algebraic-form/06-combined', 'complex/02-gauss-plane/03-conjugate-symmetry', 'complex/03-polar-form/03-product-and-quotient'],
      ['ב', 'מספר ועוד ההופכי שלו על מעגל היחידה: פעמיים החלק הממשי', 'complex/03-polar-form/03-product-and-quotient', 'complex/03-polar-form/02-to-algebraic'],
      ['ג', 'מנה מתוך שני איברים וזווית מתוך סכום שמתאפס', 'complex-sequences/01-spirals/03-find-q', 'complex-sequences/02-sums/02-zero-sum', 'complex-sequences/01-spirals/04-moduli'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'ln של מנה מעריכית: סקיצה, השוואה לישר ונפח גוף סיבוב', parts: [
      ['א,ב', 'חיתוכים, אסימפטוטה, עלייה וסקיצה', 'exp-log/02-logarithmic/01-domain', 'exp-log/03-investigation/01-asymptotes', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'פירוק לפי חוקי לוגריתמים והשוואה לישר', 'exp-log/02-logarithmic/02-rules-and-equations'],
      ['ד', 'נפח גוף סיבוב, חומר שהאתר אינו מלמד'],
    ] },
    { n: 5, topic: 'exp-log', level: 3, asks: 'משפחת מנות עם מעריכית: כמה פעמים הנגזרת מתאפסת, התאמת גרפים ושיקוף', parts: [
      ['א', 'תחום, סימן ונקודה משותפת לכל המשפחה', 'exp-log/01-exponential/04-combined', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'מספר נקודות קיצון לפי פרמטר והתאמת גרפים', 'exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/08-combined', 'exp-log/01-exponential/04-combined'],
      ['ג', 'שיקוף ביחס לציר y', 'exp-log/03-investigation/05-transformations'],
    ] },
  ]),
  ...paper('582', 2019, 1, [2,3,3,4,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'מרכז של מעגל משתנה מתאר אליפסה, ושטח והיקף מקסימליים של מרובע', parts: [
      ['א', 'מתנאי על מרכז ורדיוס למשוואת אליפסה', 'analytic/05-loci/01-condition-to-equation', 'analytic/05-loci/02-recognise-curve', 'analytic/05-loci/05-moving-point'],
      ['ב', 'שטח מקסימלי והיקף קבוע לפי הגדרת האליפסה', 'analytic/03-ellipse/04-focal-triangle', 'analytic/03-ellipse/01-definition'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'פירמידה במערכת צירים: הצגת מקצוע, זווית בין מישורים וגובה של פירמידה ישרה', parts: [
      ['א,ב', 'הצגה פרמטרית של מקצוע ונקודה עליו', 'vectors/03-lines-and-planes/02-parametric-line', 'vectors/03-lines-and-planes/07-solid-in-axes'],
      ['ג', 'זווית בין פאה לבסיס', 'vectors/04-relations-and-angles/06-angle-between-planes', 'vectors/03-lines-and-planes/05-switching-forms', 'space/01-angles-in-solids/04-angle-between-planes'],
      ['ד', 'ישר הגובה של פירמידה ישרה', 'vectors/03-lines-and-planes/02-parametric-line', 'space/01-angles-in-solids/05-foot-of-height'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'חזקה שלישית ששווה לצמוד, מעגל היחידה, סיבוב וסכום אפס', parts: [
      ['א', 'משוואה בין חזקה לצמוד', 'complex/06-equations/02-conjugate-equations', 'complex/05-roots/04-roots-of-unity'],
      ['ב', 'תנאי על מכפלת מספר בצמוד שלו: מעגל היחידה', 'complex/07-loci/01-circle', 'complex/02-gauss-plane/03-conjugate-symmetry'],
      ['ג', 'סיבוב של כל הפתרונות: המשוואה החדשה והסכום', 'complex/05-roots/03-polygon-to-equation', 'complex/05-roots/05-sum-and-product', 'complex/03-polar-form/05-rotation-by-angle', 'complex-sequences/02-sums/02-zero-sum'],
    ] },
    { n: 4, topic: 'exp-log', level: 3, asks: 'מנה מעריכית עם נקודה שחסרה בגרף, ערך מוחלט ושטח', parts: [
      ['א', 'פרמטר מתוך אסימפטוטה אנכית', 'exp-log/01-exponential/04-combined', 'exp-log/03-investigation/01-asymptotes'],
      ['ב,ג', 'תחום, צמצום וסקיצה', 'exp-log/01-exponential/01-equations', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch'],
      ['ד', 'ערך מוחלט אחרי הזזה ושטח', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/03-investigation/05-transformations', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area'],
      ['ה', 'נקודה סימטרית', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/01-exponential/01-equations'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'מעריכית של פונקציה שומרת על נקודות הקיצון, ו־x כפול ln של חזקה', parts: [
      ['א', 'הוכחה שלפונקציה ולמעריכית שלה אותן נקודות קיצון', 'exp-log/05-derivative-graphs/03-combined', 'exp-log/01-exponential/02-derivative'],
      ['ב,ג', 'תחום וחיתוכים לפי זוגיות n', 'exp-log/02-logarithmic/01-domain', 'exp-log/02-logarithmic/02-rules-and-equations'],
      ['ד', 'אי־זוגיות, קיצון וסקיצה', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/03-sketch'],
      ['ה', 'קיצון של המעריכית של הפונקציה', 'exp-log/03-investigation/08-combined', 'exp-log/05-derivative-graphs/03-combined'],
    ] },
  ]),
  ...paper('582', 2018, 8, [2,3,3,4,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 2, asks: 'מיתר בפרבולה לפי שיפוע ואמצע, ומשיקים מאונכים בקצותיו', parts: [
      ['א', 'פרמטר מתוך שיפוע ואמצע של מיתר', 'analytic/02-parabola/04-parabola-and-line', 'analytic/02-parabola/02-find-p'],
      ['ב,ג', 'זוגות נקודות שהמשיקים בהן מאונכים', 'analytic/02-parabola/03-tangent-at-point', 'analytic/02-parabola/06-combined'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'תיבה: נקודה על אלכסון ויחס, והמשך קטע עד לפאה', parts: [
      ['א,ב', 'הבעת וקטור, נקודות על ישר אחד ויחס', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/03-divide-segment', 'vectors/01-geometric-vectors/04-parallel-and-collinear'],
      ['ג', 'חיתוך של ישר עם מישור פאה', 'vectors/01-geometric-vectors/06-line-meets-plane', 'vectors/01-geometric-vectors/05-segments-intersection'],
    ] },
    { n: 3, topic: 'complex-sequences', level: 2, asks: 'משוואה עם צמוד, זווית ישרה במעגל, וסדרה עם מנה i שהסכום שלה מתאפס', parts: [
      ['א', 'משוואה עם צמוד ומודול נתון, וקוטר במעגל', 'complex/06-equations/02-conjugate-equations', 'complex/07-loci/03-lines-and-rays', 'complex/02-gauss-plane/02-distance', 'complex/02-gauss-plane/03-conjugate-symmetry'],
      ['ב', 'קודקוד במשולש ישר זווית שווה שוקיים: כפל ב־i', 'complex/02-gauss-plane/05-rotation-by-i'],
      ['ג', 'מנה מתוך שני איברים סמוכים ומתי הסכום מתאפס', 'complex-sequences/01-spirals/03-find-q', 'complex-sequences/02-sums/02-zero-sum', 'complex-sequences/02-sums/04-find-n'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'מנה עם מכנה שתמיד חיובי: אסימפטוטות, קיצון מהסבר ולא מחישוב ושטח', parts: [
      ['א', 'מינימום של פונקציית עזר ואי־שוויון', 'exp-log/03-investigation/02-extrema', 'exp-log/01-exponential/02-derivative'],
      ['ב', 'תחום, אסימפטוטות, חיתוכים ונגזרת', 'exp-log/03-investigation/01-asymptotes', 'exp-log/01-exponential/02-derivative'],
      ['ג', 'הסבר לקיום שתי נקודות קיצון לפי סקיצה', 'exp-log/03-investigation/03-sketch', 'exp-log/05-derivative-graphs/03-combined'],
      ['ד', 'אינטגרל של נגזרת חלקי הפונקציה', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, outside: true, asks: 'ln של מעריכית ועוד קבוע ואסימפטוטה משופעת: נושא שאינו ברשימת החומר', parts: [
      ['א,ב', 'תחום, עלייה וירידה', 'exp-log/02-logarithmic/01-domain', 'exp-log/02-logarithmic/03-derivative'],
      ['ג', 'הפרש של שתי פונקציות לפי חוקי לוגריתמים', 'exp-log/02-logarithmic/02-rules-and-equations'],
      ['ד,ה', 'פרמטר לפי מינימום על אסימפטוטה וסקיצה משותפת', 'exp-log/02-logarithmic/04-combined', 'exp-log/03-investigation/03-sketch'],
    ] },
  ]),
  ...paper('582', 2018, 6, [2,3,3,4,5], [2,2,2,2,3], [
    { n: 1, topic: 'analytic', level: 3, asks: 'יחס מרחקים שווה 1 ויחס מרחקים שווה 2, ומרכזי מעגלים שמשיקים לישר ועוברים בנקודה', parts: [
      ['א', 'יחס מרחקים 1: אנך אמצעי', 'analytic/05-loci/01-condition-to-equation', 'analytic/01-line-and-circle/01-line-equation'],
      ['ב', 'יחס מרחקים 2: מעגל', 'analytic/05-loci/01-condition-to-equation', 'analytic/05-loci/02-recognise-curve', 'complex/07-loci/04-apollonius-circle'],
      ['ג', 'מרכזי מעגלים שמשיקים לישר ועוברים בנקודה: פרבולה', 'analytic/05-loci/03-by-definition'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'תיבה במערכת צירים: מישור, ישרים מצטלבים ופרמטר מתוך זווית', parts: [
      ['א', 'מישור דרך שלוש נקודות', 'vectors/03-lines-and-planes/07-solid-in-axes', 'vectors/03-lines-and-planes/05-switching-forms', 'vectors/03-lines-and-planes/04-plane-equation'],
      ['ב', 'הצגות של שני ישרים והוכחה שהם מצטלבים', 'vectors/03-lines-and-planes/02-parametric-line', 'vectors/04-relations-and-angles/01-two-lines'],
      ['ג', 'פרמטר מתוך זווית נתונה', 'vectors/04-relations-and-angles/04-angle-between-lines', 'vectors/04-relations-and-angles/07-unknown-length'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'שני מספרים עם אותו מודול וזוויות שסכומן 90°, משולש שווה שוקיים ושטח', parts: [
      ['א', 'מכפלה מדומה טהורה', 'complex/03-polar-form/03-product-and-quotient'],
      ['ב', 'סימטריה סביב הישר y=x', 'complex/02-gauss-plane/03-conjugate-symmetry', 'complex/07-loci/02-perpendicular-bisector'],
      ['ג', 'שורש ריבועי ושטח של מרובע', 'complex/01-algebraic-form/05-square-root', 'complex/02-gauss-plane/04-areas', 'complex/01-algebraic-form/02-add-multiply'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'משפחת מעריכיות עם פרמטר: סקיצות ויחס שטחים שתלוי בפרמטר', parts: [
      ['א', 'חיתוכים, אסימפטוטה וקיצון עם פרמטר', 'exp-log/01-exponential/01-equations', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/01-exponential/04-combined'],
      ['ב', 'שתי סקיצות באותה מערכת', 'exp-log/03-investigation/03-sketch', 'exp-log/03-investigation/05-transformations'],
      ['ג', 'שטח עד למשיק אופקי והוכחת יחס', 'exp-log/04-integrals/03-area', 'exp-log/04-integrals/01-basic'],
    ] },
    { n: 5, topic: 'exp-log', level: 3, asks: 'נתון הגרף של ln של הפונקציה, וממנו משחזרים את הפונקציה עצמה', parts: [
      ['א,ב,ג', 'ערכים, סימן וחיתוכים מתוך הגרף של ln', 'exp-log/02-logarithmic/02-rules-and-equations', 'exp-log/03-investigation/08-combined', 'exp-log/02-logarithmic/01-domain'],
      ['ד,ה,ו', 'אסימפטוטות, עלייה וירידה וסקיצה', 'exp-log/05-derivative-graphs/03-combined', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch'],
      ['ז', 'הערכת אינטגרל לפי ערך מינימלי', 'exp-log/04-integrals/05-without-computing'],
    ] },
  ]),
  ...paper('582', 2018, 1, [2,2,3,4,5], null, [
    { n: 1, topic: 'analytic', level: 3, asks: 'משפט חוצה הזווית נותן מעגל, שטח מקסימלי ומשיק מנקודה מחוץ למעגל', parts: [
      ['א', 'יחס מרחקים קבוע לפי חוצה זווית', 'analytic/05-loci/04-tangents-and-bisectors', 'analytic/05-loci/01-condition-to-equation', 'complex/07-loci/04-apollonius-circle'],
      ['ב', 'שטח מקסימלי של משולש', 'analytic/05-loci/07-excluded-points'],
      ['ג', 'נקודות השקה של משיקים מנקודה חיצונית', 'analytic/01-line-and-circle/05-tangent-from-point'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'מנסרה ופירמידה עם בסיס משותף: יחס נפחים, זווית עם פאה ומישור', parts: [
      ['א', 'גובה מתוך יחס נפחים', 'space/02-areas-and-volumes/02-pyramid', 'space/02-areas-and-volumes/01-prism', 'vectors/05-distances/06-volume'],
      ['ב', 'זווית בין פאה לבסיס', 'space/01-angles-in-solids/04-angle-between-planes', 'vectors/04-relations-and-angles/06-angle-between-planes'],
      ['ג', 'אורך מקצוע מתוך נפח', 'space/02-areas-and-volumes/04-from-angle-to-volume', 'space/02-areas-and-volumes/05-letters-and-angles'],
      ['ד', 'שיעורי קודקוד ומישור דרך שלוש נקודות', 'vectors/03-lines-and-planes/07-solid-in-axes', 'vectors/03-lines-and-planes/05-switching-forms', 'vectors/03-lines-and-planes/04-plane-equation'],
    ] },
    { n: 3, topic: 'complex', level: 2, outside: true, asks: 'משוואה ריבועית עם מקדמים מרוכבים; ההמשך בסדרה חשבונית ירד במיקוד 2027', parts: [
      ['א', 'משוואה ריבועית עם מקדמים מרוכבים', 'complex/06-equations/01-complex-quadratic', 'complex/01-algebraic-form/05-square-root'],
      ['ב', 'סדרה חשבונית של מרוכבים, ירדה במיקוד'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'מנה מעריכית: חקירה, חסם לאינטגרל וסימטריה של פונקציה אי־זוגית אחרי הזזה', parts: [
      ['א', 'חקירה מלאה עם נקודת פיתול', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'חסם לאינטגרל', 'exp-log/04-integrals/05-without-computing'],
      ['ג', 'הזזה לפונקציה אי־זוגית ומסקנה על אינטגרלים', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/03-investigation/05-transformations', 'exp-log/04-integrals/05-without-computing'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, outside: true, asks: 'חזקת ln חלקי שורש ונפח גוף סיבוב: שני נושאים שירדו או שאינם נלמדים', parts: [
      ['א,ב', 'תחום, חיתוך, ופרמטר מתוך נפח גוף סיבוב', 'exp-log/02-logarithmic/01-domain'],
      ['ג,ד', 'קיצון, אסימפטוטה וסקיצה', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch'],
      ['ה', 'הזזה אנכית ומספר פתרונות', 'exp-log/03-investigation/05-transformations', 'exp-log/03-investigation/03-sketch'],
    ] },
  ]),
  ...paper('582', 2017, 8, [2,3,3,4,5], null, [
    { n: 1, topic: 'analytic', level: 2, asks: 'פרבולה כמקום גאומטרי של נקודת חיתוך, מוקד, מדריך ומשולש שווה צלעות', parts: [
      ['א', 'נקודת חיתוך של שני ישרים שתלויים בפרמטר', 'analytic/05-loci/06-two-moving-points', 'analytic/01-line-and-circle/01-line-equation', 'analytic/05-loci/07-excluded-points'],
      ['ב', 'המדריך לפי משולש שווה שוקיים ומשולש שווה צלעות', 'analytic/02-parabola/01-definition', 'analytic/02-parabola/02-find-p'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'קובייה: יחס פרמטרים מתוך מקבילות למישור, זווית ומצב הדדי', parts: [
      ['א', 'ישר מקביל למישור לפי צירוף וקטורים', 'vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/01-geometric-vectors/06-line-meets-plane'],
      ['ב', 'זווית בין ישר למישור בלי שיעורים', 'vectors/04-relations-and-angles/05-angle-line-plane', 'vectors/02-dot-product/01-definition-and-angle', 'space/01-angles-in-solids/01-line-and-base'],
      ['ג', 'מצב הדדי של שני ישרים', 'vectors/04-relations-and-angles/01-two-lines'],
    ] },
    { n: 3, topic: 'complex', level: 2, asks: 'משולש שווה צלעות על מעגל, מודול מתוך חזקה וכל החזקות על אותה קרן', parts: [
      ['א', 'סיבוב ב־120°', 'complex/03-polar-form/05-rotation-by-angle', 'complex/05-roots/02-regular-polygon'],
      ['ב', 'פרמטר מתוך חזקה שלישית', 'complex/04-de-moivre/01-theorem', 'complex/04-de-moivre/02-high-powers'],
      ['ג', 'מחזוריות של חזקות: אותה קרן', 'complex/04-de-moivre/02-high-powers', 'complex/03-polar-form/06-ratio-and-angle', 'complex-sequences/01-spirals/06-rays-and-polygons'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'מעריכית של ריבועית, שתי נגזרות באותה מערכת וחציית שטח לפי סימטריה', parts: [
      ['א', 'פרמטר מתוך חיתוך של נגזרות', 'exp-log/01-exponential/02-derivative', 'exp-log/01-exponential/01-equations'],
      ['ב', 'אי־זוגיות, חיתוכים וסקיצה של נגזרות', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/03-investigation/03-sketch'],
      ['ג', 'שטח של נגזרת ושיקולי סימטריה', 'exp-log/05-derivative-graphs/02-area-under-derivative', 'exp-log/04-integrals/05-without-computing'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'קווית ועוד ln עם פרמטר: תנאי לקיצון, נקודה קבועה ואינטגרל', parts: [
      ['א,ב', 'תחום ותנאי על הפרמטר לקיום קיצון', 'exp-log/02-logarithmic/01-domain', 'exp-log/02-logarithmic/03-derivative', 'exp-log/02-logarithmic/04-combined'],
      ['ג', 'נקודה שאינה תלויה בפרמטר', 'exp-log/02-logarithmic/04-combined', 'exp-log/02-logarithmic/02-rules-and-equations'],
      ['ד,ה', 'סקיצה ואינטגרל עם ln חלקי x', 'exp-log/03-investigation/03-sketch', 'exp-log/04-integrals/02-inner-derivative'],
    ] },
  ]),
  ...paper('582', 2017, 6, [2,3,4,5,6], null, [
    { n: 1, topic: 'analytic', level: 2, asks: 'מעוין שקודקודיו מוקדי אליפסה וקודקודיה, ופרבולה עם אותו מוקד', parts: [
      ['א', 'מעוין לפי צלע וגובה, ואליפסה מתוך מוקדים', 'analytic/03-ellipse/03-find-equation', 'analytic/03-ellipse/04-focal-triangle', 'analytic/01-line-and-circle/02-point-line-distance'],
      ['ב', 'פרמטר הפרבולה והוכחה שהמוקד משותף', 'analytic/02-parabola/02-find-p', 'analytic/02-parabola/01-definition'],
      ['ג', 'יחס מרחקים מהמוקד ומהמדריך', 'analytic/02-parabola/01-definition'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'פירמידה ריבועית ישרה: הוכחת גובה, קודקוד לפי נפח ומישור', parts: [
      ['א', 'אמצע אלכסון וניצבות', 'vectors/01-geometric-vectors/03-divide-segment', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/02-dot-product/04-perpendicular-to-plane'],
      ['ב', 'קודקוד לפי נפח', 'vectors/05-distances/06-volume', 'vectors/03-lines-and-planes/01-coordinates'],
      ['ג', 'מישור אנכי דרך שלוש נקודות ובדיקת נקודה', 'vectors/03-lines-and-planes/05-switching-forms', 'vectors/03-lines-and-planes/04-plane-equation'],
    ] },
    { n: 3, topic: 'complex-sequences', level: 2, asks: 'שורשים שלישיים כאיברים עוקבים בסדרה הנדסית, מחזוריות ומשולשים חופפים', parts: [
      ['א', 'פתרון של משוואה ממעלה 3', 'complex/05-roots/01-nth-roots'],
      ['ב', 'הפתרונות כאיברים עוקבים ומציאת איבר נוסף', 'complex-sequences/03-roots-as-sequence/01-solutions-as-terms', 'complex-sequences/01-spirals/02-general-term', 'sequences/01-basics/06-prove-geometric'],
      ['ג', 'מחזוריות, שטח משולש וחפיפה של כל שלושה איברים עוקבים', 'complex-sequences/01-spirals/06-rays-and-polygons', 'complex-sequences/04-exam-strategy/02-areas', 'complex-sequences/03-roots-as-sequence/01-solutions-as-terms', 'complex-sequences/01-spirals/01-rotate-and-stretch'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: '1 פחות קווית חלקי מעריכית של ריבוע, והפונקציה 1/f באותה מערכת', parts: [
      ['א', 'קיצון, אסימפטוטות וסקיצה', 'exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch'],
      ['ב', 'הפונקציה 1/f לפי הסעיף הקודם', 'exp-log/03-investigation/06-reciprocal'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'נגזרת מהצורה h\'/h: שחזור הפונקציה וחקירה', parts: [
      ['א,ב', 'תחום וסימן של פונקציה רציונלית', 'exp-log/02-logarithmic/01-domain'],
      ['ג', 'פונקציה קדומה עם ln לפי נקודה, קבוע שונה בכל חלק', 'exp-log/04-integrals/02-inner-derivative'],
      ['ד,ה,ו', 'אסימפטוטות, ירידה וסקיצה', 'exp-log/03-investigation/01-asymptotes', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/03-sketch'],
    ] },
  ]),
  ...paper('582', 2017, 1, [2,3,3,4,5], null, [
    { n: 1, topic: 'analytic', level: 2, asks: 'שתי פרבולות סימטריות, משיקים מאונכים, ריבוע ומעגל', parts: [
      ['א', 'נקודות השקה של משיקים מאונכים', 'analytic/02-parabola/03-tangent-at-point'],
      ['ב', 'קודקוד רביעי בריבוע ומעגל שמשיק לשתי צלעות', 'analytic/01-line-and-circle/01-line-equation', 'analytic/01-line-and-circle/04-tangent-at-point', 'analytic/01-line-and-circle/07-circle-from-conditions'],
    ] },
    { n: 2, topic: 'vectors', level: 2, asks: 'פירמידה עם שלושה מקצועות מאונכים: מישור מקביל למקצוע, יחס נפחים וזווית', parts: [
      ['א', 'יחס חלוקה מתוך מקבילות', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/03-lines-and-planes/06-plane-through-lines', 'vectors/01-geometric-vectors/03-divide-segment'],
      ['ב', 'יחס נפחים לפי יחסי מקצועות', 'vectors/05-distances/06-volume', 'space/02-areas-and-volumes/07-similar-solids'],
      ['ג', 'זווית בין ישר למישור', 'vectors/04-relations-and-angles/05-angle-line-plane', 'vectors/03-lines-and-planes/05-switching-forms', 'vectors/03-lines-and-planes/07-solid-in-axes'],
    ] },
    { n: 3, topic: 'complex', level: 3, outside: true, asks: 'שני מעגלים במישור גאוס; הסעיף האחרון בסדרה חשבונית ירד במיקוד 2027', parts: [
      ['א,ב', 'מעגלים מתוך משוואות עם z והצמוד, ונקודות החיתוך', 'complex/07-loci/01-circle', 'complex/06-equations/02-conjugate-equations'],
      ['ג', 'מרכז המעגל והצמוד שלו', 'complex/07-loci/01-circle', 'complex/02-gauss-plane/03-conjugate-symmetry'],
      ['ד', 'סדרה חשבונית של מרוכבים, ירדה במיקוד'],
    ] },
    { n: 4, topic: 'exp-log', level: 2, asks: 'מעריכית עם ביטוי ריבועי במעריך: זוגיות, פיתול, גרף הנגזרת וסימן של מכפלה', parts: [
      ['א', 'פרמטר מתוך זוגיות', 'exp-log/03-investigation/04-symmetry-and-absolute'],
      ['ב,ג', 'פרמטר מתוך נקודות פיתול ותחומי קעירות', 'exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/02-extrema', 'exp-log/01-exponential/04-combined'],
      ['ד,ה', 'סקיצת הפונקציה והנגזרת', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch', 'exp-log/05-derivative-graphs/01-read-derivative'],
      ['ו', 'סימן של מכפלת שתי נגזרות', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/05-derivative-graphs/03-combined'],
    ] },
    { n: 5, topic: 'exp-log', level: 2, asks: 'שני ln של ביטויים מעריכיים: אותו תחום, נקודה משותפת והפרש קווי', parts: [
      ['א,ב', 'פרמטרים מתוך תחום ונקודת קיצון', 'exp-log/02-logarithmic/01-domain', 'exp-log/02-logarithmic/04-combined', 'exp-log/02-logarithmic/03-derivative'],
      ['ג', 'הוכחת ירידה וקעירות', 'exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/02-extrema'],
      ['ד', 'הפרש של ln: פונקציה קווית', 'exp-log/02-logarithmic/02-rules-and-equations'],
      ['ה', 'אסימפטוטות וסקיצה משותפת', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch'],
    ] },
  ]),
];
