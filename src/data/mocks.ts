/** Mock exams that their authors published openly, question by question: what each asks for, in our own words, and the units it needs.
 * GuyAI: units were chosen from the topic line of each question on the site, not from every part. The other three were read in full.
 * GuyAI's terms allow ordinary links and forbid automated collection: no script may request its pages. The site owner decided to keep this index (docs/content-permissions.md); remove it if GuyAI asks.
 * No question or solution text is copied; the links open the author's own page or file. */
export interface MockQuestion { n: number; asks: string; units: string[]; url: string; solution: string }
export interface Mock { id: string; title: string; source: string; /** The site that the links open. */ site: string; year?: string; note: string; questions: MockQuestion[] }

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
  'g1': [
    ['מעגל כמקום גאומטרי, ומתיחה שלו לאליפסה', ['analytic/03-ellipse/04-focal-triangle', 'analytic/05-loci/01-condition-to-equation', 'analytic/03-ellipse/05-stretch-and-shift']],
    ['מנסרה משולשת: חלוקה ביחס 5:2, מישור ונפח', ['vectors/01-geometric-vectors/03-divide-segment', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/05-distances/06-volume']],
    ['מספר וההופכי שלו, ומצולע משוכלל בן 12 צלעות', ['complex/03-polar-form/07-inverse-quadrilateral', 'complex/05-roots/02-regular-polygon']],
    ['מעריכית עם פרמטר, ההופכית לה ועוד קבוע, ואינטגרל מקסימלי', ['exp-log/02-logarithmic/04-combined', 'exp-log/03-investigation/06-reciprocal', 'exp-log/04-integrals/05-without-computing']],
    ['מעריכית עם פרמטר: השקה לציר, ln של הפונקציה וחסם לאינטגרל', ['exp-log/01-exponential/04-combined', 'exp-log/03-investigation/08-combined', 'exp-log/04-integrals/05-without-computing']],
  ],
  'g2': [
    ['אליפסה, מעגל שמרכזו במוקד, משיק וריבוע', ['analytic/03-ellipse/02-canonical-equation', 'analytic/01-line-and-circle/04-tangent-at-point', 'analytic/03-ellipse/06-combined']],
    ['שני מישורים עם פרמטר: ישר חיתוך, זווית ושטח משולש', ['vectors/04-relations-and-angles/03-two-planes', 'vectors/04-relations-and-angles/06-angle-between-planes', 'vectors/04-relations-and-angles/07-unknown-length']],
    ['שורש ריבועי, מקומות גאומטריים מעגליים ושורשים מסדר 3', ['complex/01-algebraic-form/05-square-root', 'complex/07-loci/01-circle', 'complex/05-roots/01-nth-roots']],
    ['חקירה של פונקציה מעריכית ופרמטר מתוך שטח', ['exp-log/03-investigation/02-extrema', 'exp-log/04-integrals/06-combined']],
    ['מנה עם ln: חקירה, זיהוי גרף ומלבן', ['exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/03-sketch', 'exp-log/06-optimization/01-objective']],
  ],
  'g3': [
    ['מעגל מזווית ישרה, פרבולה שמוקדה במרכזו ומשיקים מקבילים', ['analytic/05-loci/07-excluded-points', 'analytic/02-parabola/05-parabola-and-circle', 'analytic/02-parabola/03-tangent-at-point']],
    ['מנסרה שבסיסה מעוין: וקטור מאונך למישור, גובה ונפח', ['vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/05-distances/06-volume', 'vectors/03-lines-and-planes/01-coordinates']],
    ['שורשים מסדר 6 והזזה: מעגל, משושה ודלתון', ['complex/05-roots/01-nth-roots', 'complex/05-roots/02-regular-polygon', 'complex/02-gauss-plane/04-areas']],
    ['מנה מעריכית עם פרמטר וטענה על אינטגרל', ['exp-log/03-investigation/08-combined', 'exp-log/04-integrals/05-without-computing']],
    ['פונקציה עם ln: חקירה, וגרף של $e$ בחזקת הפונקציה', ['exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/08-combined']],
  ],
  'g4': [
    ['מעגל חסום במשולש שמרכזו על ישר נתון', ['analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/01-line-and-circle/02-point-line-distance', 'analytic/01-line-and-circle/06-two-circles']],
    ['פירמידה משולשת: ניצבות, ישר מקביל ויחס נפחים', ['vectors/02-dot-product/03-perpendicular-vectors', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/05-distances/06-volume']],
    ['שורשים מסדר 3 ומשושה', ['complex/05-roots/01-nth-roots', 'complex/05-roots/02-regular-polygon']],
    ['שתי פונקציות מעריכיות עם אותו מכנה: גרפים ושטח', ['exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch', 'exp-log/04-integrals/03-area']],
    ['ln של ביטוי ריבועי פחות פונקציה קווית, ו־ln של הפונקציה', ['exp-log/02-logarithmic/03-derivative', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/08-combined']],
  ],
  'g5': [
    ['פרבולה ואליפסה עם מוקד משותף, ומעגל דרך נקודות החיתוך', ['analytic/03-ellipse/03-find-equation', 'analytic/02-parabola/02-find-p', 'analytic/01-line-and-circle/07-circle-from-conditions']],
    ['ישר ומישור עם פרמטר: ניצבות, נקודת חיתוך ומישור יחיד', ['vectors/04-relations-and-angles/02-line-and-plane', 'vectors/03-lines-and-planes/06-plane-through-lines']],
    ['הצגה קוטבית עם פרמטרים, שורשים מסדר 3 ושטח דלתון', ['complex/03-polar-form/03-product-and-quotient', 'complex/05-roots/01-nth-roots', 'complex/02-gauss-plane/04-areas']],
    ['פונקציה עם ln ופרמטר, ההופכית לה ושטח', ['exp-log/02-logarithmic/04-combined', 'exp-log/03-investigation/06-reciprocal', 'exp-log/04-integrals/03-area']],
    ['פונקציה אי־זוגית עם ln וההופכית לה', ['exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/03-investigation/06-reciprocal']],
  ],
  'g6': [
    ['אמצע היתר כמקום גאומטרי: פרבולה, משיק ומעגל', ['analytic/05-loci/05-moving-point', 'analytic/02-parabola/03-tangent-at-point', 'analytic/01-line-and-circle/07-circle-from-conditions']],
    ['שני מישורים בזווית 45°, ישר חיתוך ושטח משולש', ['vectors/04-relations-and-angles/06-angle-between-planes', 'vectors/04-relations-and-angles/03-two-planes', 'vectors/05-distances/03-point-to-line']],
    ['ארגומנט מתוך מנה בצמוד, דה־מואבר ודלתון', ['complex/03-polar-form/06-ratio-and-angle', 'complex/04-de-moivre/02-high-powers', 'complex/02-gauss-plane/04-areas']],
    ['מעריכית עם פרמטר: אסימפטוטות, סקיצה ושטח', ['exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch', 'exp-log/04-integrals/03-area']],
    ['מנה עם ln וההופכית לה', ['exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/06-reciprocal']],
  ],
  'g7': [
    ['פרבולה וישר, מעגל שמרכזו במוקד ומקום גאומטרי', ['analytic/02-parabola/04-parabola-and-line', 'analytic/02-parabola/05-parabola-and-circle', 'analytic/05-loci/05-moving-point']],
    ['פירמידה שמקצועותיה מאונכים: עקב הגובה ונקודה לפי נפח', ['vectors/02-dot-product/05-foot-of-perpendicular', 'vectors/05-distances/06-volume', 'vectors/04-relations-and-angles/02-line-and-plane']],
    ['מספרים צמודים, חזקות ומעגל במישור גאוס', ['complex/02-gauss-plane/03-conjugate-symmetry', 'complex/04-de-moivre/02-high-powers', 'complex/07-loci/01-circle']],
    ['פונקציה שהיא נגזרת של אחרת: חקירה, שטח ואינטגרל', ['exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/04-integrals/04-given-primitive', 'exp-log/04-integrals/03-area']],
    ['פונקציה עם ln ופרמטר, וגרף של ערך מוחלט', ['exp-log/02-logarithmic/04-combined', 'exp-log/03-investigation/04-symmetry-and-absolute']],
  ],
  'g8': [
    ['מרכזי מעגלים על אנך אמצעי, אליפסה ויחס שטחים', ['analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/03-ellipse/03-find-equation', 'analytic/03-ellipse/06-combined']],
    ['פירמידה: פרמטר על מקצוע, מישור ויחס נפחים', ['vectors/01-geometric-vectors/03-divide-segment', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/05-distances/06-volume']],
    ['מעגל, מספרים עם אותו ארגומנט ושורשים מסדר 3', ['complex/07-loci/01-circle', 'complex/03-polar-form/06-ratio-and-angle', 'complex/05-roots/01-nth-roots']],
    ['פונקציה עם ln ופרמטר, ln של הפונקציה ואינטגרל', ['exp-log/02-logarithmic/04-combined', 'exp-log/03-investigation/08-combined', 'exp-log/04-integrals/02-inner-derivative']],
    ['פונקציה עם ln, גרף הנגזרת ו־$e$ בחזקת הפונקציה', ['exp-log/03-investigation/02-extrema', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/03-investigation/08-combined']],
  ],
  'g9': [
    ['מקום גאומטרי, אליפסה ומעגלים שמשיקים לישר ולצירים', ['analytic/05-loci/01-condition-to-equation', 'analytic/03-ellipse/02-canonical-equation', 'analytic/01-line-and-circle/07-circle-from-conditions']],
    ['ריבוע במרחב ופירמידה שקודקודה על ישר נתון', ['vectors/03-lines-and-planes/02-parametric-line', 'vectors/03-lines-and-planes/01-coordinates', 'vectors/05-distances/06-volume']],
    ['אנך אמצעי, משוואה ריבועית וריבוע מסובב', ['complex/07-loci/02-perpendicular-bisector', 'complex/06-equations/01-complex-quadratic', 'complex/02-gauss-plane/05-rotation-by-i']],
    ['פרמטר מתוך שטח מתחת לגרף הנגזרת, וקדומה עם פיתול', ['exp-log/05-derivative-graphs/02-area-under-derivative', 'exp-log/04-integrals/04-given-primitive', 'exp-log/03-investigation/02-extrema']],
    ['פונקציה עם ln, ln של מינוס הפונקציה והשוואת אינטגרלים', ['exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/08-combined', 'exp-log/04-integrals/05-without-computing']],
  ],
  'g10': [
    ['שני מעגלים משיקים ומשיקים משותפים', ['analytic/01-line-and-circle/06-two-circles', 'analytic/01-line-and-circle/05-tangent-from-point']],
    ['פירמידה: וקטור מקביל למישור, נפח וישרים מצטלבים', ['vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/05-distances/06-volume', 'vectors/04-relations-and-angles/01-two-lines']],
    ['מעוין במישור גאוס, הופכיים ושורשי משוואה', ['complex/03-polar-form/07-inverse-quadrilateral', 'complex/05-roots/01-nth-roots']],
    ['מעריכית עם פרמטר: זיהוי גרפים והשוואת אינטגרלים', ['exp-log/03-investigation/03-sketch', 'exp-log/03-investigation/08-combined', 'exp-log/04-integrals/05-without-computing']],
    ['פונקציה אי־זוגית לפי תכונות, ln שלה וקדומה זוגית', ['exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/03-investigation/08-combined', 'exp-log/04-integrals/02-inner-derivative']],
  ],
  'g11': [
    ['אליפסה, מעגל שמרכזו במוקד, משיק וריבוע', ['analytic/03-ellipse/02-canonical-equation', 'analytic/01-line-and-circle/04-tangent-at-point', 'analytic/03-ellipse/06-combined']],
    ['פירמידה: נקודה במישור, אנך למישור ומרחק הקודקוד', ['vectors/01-geometric-vectors/06-line-meets-plane', 'vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/05-distances/01-point-to-plane']],
    ['פרבולה במישור גאוס, שורשים, הופכי ויחס שטחים', ['complex/07-loci/05-conics', 'complex/05-roots/01-nth-roots', 'complex/03-polar-form/07-inverse-quadrilateral', 'complex/02-gauss-plane/04-areas']],
    ['מעריכית מתוך הנגזרת שלה, 1 חלקי הנגזרת ו־$e$ בחזקת פונקציה', ['exp-log/04-integrals/02-inner-derivative', 'exp-log/03-investigation/06-reciprocal', 'exp-log/03-investigation/08-combined']],
    ['פונקציה עם ln ופונקציה שנגזרתה מינוס הפונקציה', ['exp-log/03-investigation/02-extrema', 'exp-log/05-derivative-graphs/03-combined', 'exp-log/04-integrals/03-area']],
  ],
  'g12': [
    ['חוצי זווית ומעגלים שמשיקים לישרים ולפרבולה', ['analytic/05-loci/04-tangents-and-bisectors', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/02-parabola/05-parabola-and-circle']],
    ['פירמידה שבסיסה מלבן: נקודות על ישר, מישור, מרחק ונפח', ['vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/05-distances/01-point-to-plane', 'vectors/05-distances/06-volume']],
    ['שורשי יחידה מסדר 8, משולש וחזקה מדומה טהורה', ['complex/05-roots/04-roots-of-unity', 'complex/02-gauss-plane/04-areas', 'complex/04-de-moivre/03-real-or-imaginary']],
    ['חזקה כפול ביטוי עם ln, ההופכית לה ושטח', ['exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/06-reciprocal', 'exp-log/04-integrals/03-area']],
    ['ln עם שבר ופונקציה קווית, ו־ln של הפונקציה', ['exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/08-combined']],
  ],
  'g13': [
    ['מעגל שמשיק לפרבולה ולציר, ומקום גאומטרי', ['analytic/02-parabola/05-parabola-and-circle', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/05-loci/05-moving-point']],
    ['תיבה: נקודה על אלכסון, הקבלה לבסיס ואנך למישור', ['vectors/01-geometric-vectors/03-divide-segment', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/02-dot-product/04-perpendicular-to-plane']],
    ['הצגה קוטבית עם פרמטרים, שורשים מסדר 6 ושטח מרובע', ['complex/03-polar-form/03-product-and-quotient', 'complex/05-roots/01-nth-roots', 'complex/02-gauss-plane/04-areas']],
    ['מנה של ביטויים ב־$e^x$: גרף הנגזרת והערכת אינטגרל', ['exp-log/03-investigation/08-combined', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/04-integrals/05-without-computing']],
    ['פונקציה עם ln: חקירה, גרף הנגזרת ושטחים', ['exp-log/03-investigation/02-extrema', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/05-derivative-graphs/02-area-under-derivative']],
  ],
  'g14': [
    ['פרבולה וישר, מעגל שמרכזו במוקד ומקום גאומטרי', ['analytic/02-parabola/04-parabola-and-line', 'analytic/02-parabola/05-parabola-and-circle', 'analytic/05-loci/05-moving-point']],
    ['תיבה במערכת צירים: מרחקים, זווית בין ישרים ונפח', ['vectors/03-lines-and-planes/07-solid-in-axes', 'vectors/04-relations-and-angles/04-angle-between-lines', 'vectors/05-distances/01-point-to-plane', 'vectors/05-distances/06-volume']],
    ['חילוק, שורשים מסדר 4 ושטח מצולע', ['complex/01-algebraic-form/03-division', 'complex/05-roots/01-nth-roots', 'complex/05-roots/02-regular-polygon']],
    ['מעריכית יורדת עם פרמטר בחזקה: שטח וערך מוחלט', ['exp-log/03-investigation/01-asymptotes', 'exp-log/04-integrals/03-area', 'exp-log/03-investigation/04-symmetry-and-absolute']],
    ['מעריכית ו־ln בפונקציה אחת, גרף הנגזרת ופרמטר', ['exp-log/02-logarithmic/03-derivative', 'exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/03-investigation/08-combined']],
  ],
  'g15': [
    ['אליפסה, פרבולה ומעגל', ['analytic/03-ellipse/02-canonical-equation', 'analytic/02-parabola/02-find-p', 'analytic/01-line-and-circle/07-circle-from-conditions']],
    ['תיבה: פרמטר על אלכסון, מישור ויחס נפחים', ['vectors/01-geometric-vectors/03-divide-segment', 'vectors/01-geometric-vectors/06-line-meets-plane', 'vectors/05-distances/06-volume']],
    ['שורשים מסדר 3, נקודות על ישר דרך הראשית ומשוואה עם צמוד', ['complex/05-roots/01-nth-roots', 'complex/03-polar-form/06-ratio-and-angle', 'complex/06-equations/02-conjugate-equations']],
    ['נגזרת כפול מעריכית של הפונקציה: סימן, קיצון ושטח', ['exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/05-derivative-graphs/03-combined', 'exp-log/04-integrals/02-inner-derivative']],
    ['ln בריבוע במכנה, ההופכית לה ושטח', ['exp-log/03-investigation/07-log-in-denominator', 'exp-log/03-investigation/06-reciprocal', 'exp-log/04-integrals/03-area']],
  ],
  'g16': [
    ['אליפסה, אמצעי קטעים ומעגל שמשיק לשני ישרים', ['analytic/03-ellipse/03-find-equation', 'analytic/05-loci/05-moving-point', 'analytic/01-line-and-circle/07-circle-from-conditions']],
    ['שני ישרים נחתכים: זווית, מישור ופירמידה', ['vectors/04-relations-and-angles/01-two-lines', 'vectors/04-relations-and-angles/04-angle-between-lines', 'vectors/03-lines-and-planes/06-plane-through-lines', 'vectors/05-distances/06-volume']],
    ['ריבוע של מספר על עקומה, שורשים מסדר 3 ומשולש מסובב', ['complex/07-loci/07-combined', 'complex/05-roots/01-nth-roots', 'complex/03-polar-form/05-rotation-by-angle']],
    ['סכום שברים עם $e^x$ ופרמטר: אסימפטוטות ושטח', ['exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/03-sketch', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area']],
    ['ln עם פרמטר בריבוע, קדומה וגרף של ערך מוחלט', ['exp-log/02-logarithmic/04-combined', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/03-investigation/04-symmetry-and-absolute']],
  ],
  'g17': [
    ['שני מעגלים ומשיקים, שטח משולש ומשיק לפרבולה', ['analytic/05-loci/04-tangents-and-bisectors', 'analytic/01-line-and-circle/06-two-circles', 'analytic/02-parabola/03-tangent-at-point']],
    ['פירמידה משולשת: זווית ישרה, ישר מקביל ויחס נפחים', ['vectors/02-dot-product/03-perpendicular-vectors', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/05-distances/06-volume']],
    ['שורשים מסדר 6, מלבן וסיבוב', ['complex/05-roots/01-nth-roots', 'complex/03-polar-form/05-rotation-by-angle', 'complex/04-de-moivre/03-real-or-imaginary']],
    ['מעריכית לפי סימן הפרמטר: גרפים והשוואת אינטגרלים', ['exp-log/03-investigation/08-combined', 'exp-log/03-investigation/03-sketch', 'exp-log/04-integrals/05-without-computing']],
    ['פונקציה עם ln וקדומה עם נקודת פיתול', ['exp-log/03-investigation/02-extrema', 'exp-log/04-integrals/02-inner-derivative']],
  ],
  'g18': [
    ['מעגל עם פרמטר, משיק ומקום גאומטרי שהוא אליפסה', ['analytic/01-line-and-circle/03-circle-equation', 'analytic/01-line-and-circle/04-tangent-at-point', 'analytic/05-loci/06-two-moving-points', 'analytic/05-loci/02-recognise-curve']],
    ['פירמידה ריבועית: מכפלה סקלרית, זווית עם הבסיס ומישור', ['vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/02-dot-product/01-definition-and-angle', 'vectors/04-relations-and-angles/05-angle-line-plane', 'vectors/03-lines-and-planes/04-plane-equation']],
    ['משוואה, ריבוע חסום וסיבוב', ['complex/05-roots/01-nth-roots', 'complex/05-roots/02-regular-polygon', 'complex/03-polar-form/05-rotation-by-angle']],
    ['מנה מעריכית, קדומה מהנגזרת הנתונה ופרמטר מתוך שטח', ['exp-log/03-investigation/01-asymptotes', 'exp-log/04-integrals/04-given-primitive', 'exp-log/04-integrals/06-combined']],
    ['מעריכית וההופכית לה: חקירה ושטח', ['exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/06-reciprocal', 'exp-log/04-integrals/03-area']],
  ],
  'g19': [
    ['מעגל מזווית ישרה, פרבולה שפתוחה שמאלה ומשיקים מקבילים', ['analytic/05-loci/07-excluded-points', 'analytic/02-parabola/02-find-p', 'analytic/02-parabola/03-tangent-at-point']],
    ['מנסרה שבסיסה מקבילית: ניצבות ומישור שמקביל לאלכסון', ['vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/03-lines-and-planes/06-plane-through-lines']],
    ['סדרה הנדסית מרוכבת: צמוד, איברים ממשיים ומדומים וסכום', ['complex-sequences/01-spirals/03-find-q', 'complex-sequences/01-spirals/05-real-or-imaginary', 'complex-sequences/02-sums/01-finite-sum']],
    ['חקירה של מעריכית ושל מנה שבנויה ממנה', ['exp-log/01-exponential/02-derivative', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/08-combined']],
    ['פונקציה עם ln, קדומה, ופרמטר חלקי הפונקציה', ['exp-log/04-integrals/02-inner-derivative', 'exp-log/03-investigation/06-reciprocal', 'exp-log/02-logarithmic/04-combined']],
  ],
  'g20': [
    ['מעוין עם מעגל חסום, פרבולה כמקום גאומטרי ומעגלים משיקים', ['analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/01-line-and-circle/04-tangent-at-point', 'analytic/05-loci/03-by-definition', 'analytic/01-line-and-circle/06-two-circles']],
    ['מנסרה משולשת במערכת צירים: מרחקים, זווית ונפח', ['vectors/03-lines-and-planes/07-solid-in-axes', 'vectors/05-distances/01-point-to-plane', 'vectors/04-relations-and-angles/04-angle-between-lines', 'vectors/05-distances/06-volume']],
    ['מספר ו־i חלקי המספר, ושתי משוואות עם פתרונות משותפים', ['complex/03-polar-form/03-product-and-quotient', 'complex/05-roots/01-nth-roots', 'complex/02-gauss-plane/04-areas']],
    ['חזקה כפול ln בריבוע, ההופכית לה ושטח', ['exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/06-reciprocal', 'exp-log/04-integrals/03-area']],
    ['ln של הופכי של חזקה: זיהוי גרף וביטוי ריבועי בלוגריתם', ['exp-log/02-logarithmic/02-rules-and-equations', 'exp-log/03-investigation/03-sketch', 'exp-log/02-logarithmic/04-combined']],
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
  const g = id.match(/^g(\d+)$/)?.[1];
  const questions = ROWS[id]!.map(([asks, units, p, s], i): MockQuestion => {
    const url = g ? `https://www.guyai.co.il/bagrut/math/572/mock-${g}#q${i + 1}` : id === 'mm' ? SAMPLE : `${AM_EXAM}#page=${p}`;
    return { n: i + 1, asks, units, url, solution: p ? `${AM_SOLUTION}#page=${s}` : url };
  });
  if (g) return { id, title: `מתכונת 572 מספר ${g}`, source: 'GuyAI', site: 'GuyAI', note: 'השאלות והפתרונות נמצאים באתר GuyAI. הפתרונות נכתבו בבינה מלאכותית ועלולות להיות בהם טעויות.', questions };
  if (id === 'mm') return { id, title: 'שאלות דמויות בגרות 582, דוגמה 1', source: 'מרכז המורים הארצי למתמטיקה, באתר מלומד', site: 'מלומד', note: 'השאלות של מרכז המורים, הפתרון של מלומד. פתוח לכולם.', questions };
  return { id, title: `מתכונת 572 לקיץ 2026, מבחן ${id.slice(3)}`, source: 'א.מ. ספרי מתמטיקה', site: 'א.מ. ספרי מתמטיקה', year: '2026', note: 'קובץ מבחנים וקובץ פתרונות מלאים, פתוחים לכולם.', questions };
}
export const MOCKS: Mock[] = Object.keys(ROWS).map(mock);

/** Mock questions that need the unit. */
export function mocksForUnit(unit: string): (MockQuestion & { mock: Mock })[] {
  return MOCKS.flatMap((m) => m.questions.filter((q) => q.units.includes(unit)).map((q) => ({ ...q, mock: m })));
}
