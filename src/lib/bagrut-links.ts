import { ALL_LESSONS, type TopicId } from '../data/curriculum.ts';
import { EXAM_MAP, type ExamQuestion, type ExamSitting } from '../data/exam-map.ts';
import { REAL_QUESTIONS, type ExamPart } from '../data/exam-questions.ts';
import { GUYAI_SITTINGS, MELUMAD_SITTINGS } from '../data/melumad.ts';
import { RESOURCES } from '../data/resources.ts';

export interface BagrutLink {
  /** Stable id like "572-2026-8-q3". */
  id: string;
  exam: string;
  year: number;
  season: 'winter' | 'summer';
  moed: string;
  /** Human label like "קיץ 2026, מועד ב". */
  sittingLabel: string;
  /** Question number in the paper (1..5). */
  n: number;
  topic: TopicId;
  /** Extra topics that also teach core parts of this question (e.g. space for 3D solids, sequences for complex-sequences). */
  topics: TopicId[];
  skills: string[];
  /** One line on what the question asks for, in our own words. */
  asks: string;
  /** Each part: labels, technique and the units that teach it. Written after reading the paper. */
  parts: ExamPart[];
  /** Has a part outside the 2027 focus or outside the current syllabus. */
  outside: boolean;
  /** Page of the question in the PDF. */
  page: number;
  /** Official Ministry exam PDF, opened at the page of the question. */
  examUrl: string;
  /** Worked solution of the whole paper (open to all). */
  solutionUrl: string;
  solutionLabel: string;
  /** Official answers PDF, at the right page. Final answers only, without the way. */
  answersUrl?: string;
  /** True when solutionUrl points to a worked solution of this sitting. */
  hasDirectSolution: boolean;
  /** Optional extra detailed solution (e.g. blog walkthrough). */
  extraSolution?: { url: string; label: string };
  /** Matching lesson ids (e.g. "analytic/02-parabola"). */
  lessons: string[];
  /** Matching unit ids (e.g. "analytic/02-parabola/03-tangent-at-point"). */
  units: string[];
  /** Step-by-step original solution roadmap tied to the question's skills. */
  steps: string[];
}

const SEASON_HE = { winter: 'חורף', summer: 'קיץ' } as const;

export function sittingLabel(s: Pick<ExamSitting, 'year' | 'season' | 'moed'>): string {
  const season = SEASON_HE[s.season];
  const moed = s.moed && s.moed !== season ? s.moed.replace(/^חורף,\s*/, '') : '';
  return `${season} ${s.year}${moed ? `, ${moed}` : ''}`;
}

const sittingKey = (s: ExamSitting) => `${s.exam}-${s.year}-${s.url.match(/\/sheeloney_bagrut\/\d+\/(\d+)\//)?.[1] ?? '0'}`;

/** Worked solution of a sitting. The Ministry's files hold final answers only, so they are given separately, as answersUrl. */
function findSolution(s: ExamSitting): { url: string; label: string; direct: boolean } {
  const url = MELUMAD_SITTINGS[sittingKey(s)];
  if (url) return { url, label: 'פתרון מלא (מלומד, פתוח לכולם)', direct: true };
  const archive = RESOURCES.find((r) => r.url.includes('m-math.co.il/5/582/exam-582/'));
  return {
    url: archive?.url ?? 'https://www.m-math.co.il/5/582/exam-582/',
    label: 'פתרונות בגרות (לומדים מתמטיקה)',
    direct: false,
  };
}

interface Rule {
  /** Match against the joined skill text of a question (or individual skill). */
  re: RegExp;
  /** Unit ids (each automatically implies its parent lesson). */
  units: string[];
  /** Concise Hebrew guidance step explaining how to apply the taught technique. */
  step: string;
}

const RULES: Record<TopicId, Rule[]> = {
  analytic: [
    { re: /משיק לפרבולה|משיקים מאונכים|משיקים מקבילים/, units: ['analytic/02-parabola/03-tangent-at-point'], step: 'משיק לפרבולה בנקודה $(x_0,y_0)$: משתמשים ב־$yy_0=p(x+x_0)$ ובשיפוע $\\frac{p}{y_0}$.' },
    { re: /פרבולה|מוקד|מדריך|מיתר בפרבולה/, units: ['analytic/02-parabola/01-definition', 'analytic/02-parabola/02-find-p', 'analytic/02-parabola/04-parabola-and-line', 'analytic/02-parabola/06-combined'], step: 'בפרבולה $y^2=2px$: המוקד $\\left(\\frac{p}{2},0\\right)$, המדריך $x=-\\frac{p}{2}$, ומרחק נקודה מהמוקד הוא $x_0+\\frac{p}{2}$.' },
    { re: /אליפסה|מתיחת מעגל|היקף/, units: ['analytic/03-ellipse/01-definition', 'analytic/03-ellipse/03-find-equation', 'analytic/03-ellipse/04-focal-triangle', 'analytic/03-ellipse/06-combined'], step: 'באליפסה $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$: משתמשים ב־$c^2=a^2-b^2$ ובסכום המרחקים מהמוקדים $PF_1+PF_2=2a$.' },
    { re: /היפרבולה/, units: ['analytic/04-hyperbola/01-definition', 'analytic/04-hyperbola/03-find-equation', 'analytic/04-hyperbola/04-combined'], step: 'בהיפרבולה: משתמשים ב־$c^2=a^2+b^2$ ובהפרש המרחקים $|PF_1-PF_2|=2a$.' },
    { re: /מעגלים משיקים|שני מעגלים|משיקים משותפים|מיתר משותף/, units: ['analytic/01-line-and-circle/06-two-circles', 'analytic/01-line-and-circle/08-combined'], step: 'בשני מעגלים משיקים: המרחק בין המרכזים הוא $R_1+R_2$ (מבחוץ) או $|R_1-R_2|$ (מבפנים).' },
    { re: /משיק למעגל|משיקים שווים|אורך משיק|מעגל משיק/, units: ['analytic/01-line-and-circle/04-tangent-at-point', 'analytic/01-line-and-circle/05-tangent-from-point', 'analytic/01-line-and-circle/07-circle-from-conditions'], step: 'במעגל ומשיק: הרדיוס לנקודת ההשקה מאונך למשיק, ומרחק המרכז מהישר שווה לרדיוס $R$.' },
    { re: /מעגל/, units: ['analytic/01-line-and-circle/03-circle-equation', 'analytic/01-line-and-circle/07-circle-from-conditions', 'analytic/01-line-and-circle/08-combined'], step: 'כותבים את משוואת המעגל $(x-a)^2+(y-b)^2=R^2$ ומציבים את התנאים הגאומטריים על המרכז והרדיוס.' },
    { re: /הזזה|מתיחה/, units: ['analytic/03-ellipse/05-stretch-and-shift', 'analytic/05-loci/02-recognise-curve'], step: 'מזהים את צורת העקומה לאחר הזזה או מתיחה, ומשלימים לריבוע כדי לקרוא מרכז ופרמטרים.' },
    { re: /מקום גאומטרי|אמצעי קטעים|מפגש תיכונים|קטע מחליק|יחס מרחקים|חוצה זווית/, units: ['analytic/05-loci/01-condition-to-equation', 'analytic/05-loci/03-by-definition', 'analytic/05-loci/05-moving-point', 'analytic/05-loci/08-combined'], step: 'למקום גאומטרי: מסמנים נקודה כללית $P(x,y)$, מתרגמים את התנאי הגאומטרי למשוואה, מפשטים ומסווגים.' },
    { re: /שטח מקסימלי|שטח משולש|שטח|ריבוע|מעוין|טרפז|יחס קטעים/, units: ['analytic/01-line-and-circle/01-line-equation', 'analytic/01-line-and-circle/02-point-line-distance'], step: 'מבטאים אורכים וגבהים בעזרת מרחק בין נקודות ומרחק נקודה מישר, ופותרים את השוויון או הקיצון.' },
  ],
  vectors: [
    { re: /צירוף לינארי|נקודות על ישר אחד|יחס|מפגש תיכונים|וקטורים ב/, units: ['vectors/01-geometric-vectors/02-basis-in-solid', 'vectors/01-geometric-vectors/03-divide-segment', 'vectors/01-geometric-vectors/04-parallel-and-collinear', 'vectors/01-geometric-vectors/07-combined'], step: 'בוחרים שלושה וקטורי בסיס $\\underline{u},\\underline{v},\\underline{w}$ מקודקוד אחד ומבטאים דרכם את כל הקטעים והחלוקות.' },
    { re: /אורך|מכפלה סקלרית|ניצבות|מאונך|מקצועות מאונכים|מעוין/, units: ['vectors/02-dot-product/01-definition-and-angle', 'vectors/02-dot-product/02-length', 'vectors/02-dot-product/03-perpendicular-vectors', 'vectors/02-dot-product/04-perpendicular-to-plane', 'vectors/02-dot-product/06-combined'], step: 'בודקים ניצבות באמצעות מכפלה סקלרית אפס ($\\underline{a}\\cdot\\underline{b}=0$) ומחשבים אורכים בעזרת $|\\underline{a}|^2=\\underline{a}\\cdot\\underline{a}$.' },
    { re: /מישור|הצגה פרמטרית|מערכת צירים|קובייה|תיבה/, units: ['vectors/03-lines-and-planes/02-parametric-line', 'vectors/03-lines-and-planes/04-plane-equation', 'vectors/03-lines-and-planes/07-solid-in-axes', 'vectors/03-lines-and-planes/08-combined'], step: 'ממקמים את הגוף במערכת צירים או כותבים הצגה פרמטרית, ומוצאים נורמל $\\underline{n}$ למשוואת המישור $ax+by+cz+d=0$.' },
    { re: /ישר חיתוך|שני מישורים|מצב הדדי|מקבילות|שני ישרים|מצטלבים/, units: ['vectors/04-relations-and-angles/01-two-lines', 'vectors/04-relations-and-angles/02-line-and-plane', 'vectors/04-relations-and-angles/03-two-planes', 'vectors/04-relations-and-angles/08-combined'], step: 'בודקים מצב הדדי של ישרים ומישורים בעזרת השוואת כיוונים/נורמלים ופתרון מערכת המשוואות לחיתוך.' },
    { re: /זווית/, units: ['vectors/04-relations-and-angles/04-angle-between-lines', 'vectors/04-relations-and-angles/05-angle-line-plane', 'vectors/04-relations-and-angles/06-angle-between-planes'], step: 'מחשבים זווית בין ישרים או מישורים בעזרת $\\cos$ ובין ישר למישור בעזרת $\\sin$ של המכפלה הסקלרית.' },
    { re: /מרחק/, units: ['vectors/05-distances/01-point-to-plane', 'vectors/05-distances/03-point-to-line', 'vectors/05-distances/05-skew-lines', 'vectors/05-distances/08-combined'], step: 'מחשבים מרחק נקודה ממישור בנוסחת $\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$ ומרחק ישרים מצטלבים באמצעות היטל על נורמל משותף.' },
    { re: /נפח|פירמידה|מנסרה|גובה/, units: ['vectors/05-distances/06-volume', 'vectors/05-distances/07-solid-from-equations', 'space/02-areas-and-volumes/02-pyramid', 'space/02-areas-and-volumes/08-exam-volumes'], step: 'לנפח פירמידה או מנסרה: מוצאים שטח בסיס וגובה כמרחק הקודקוד ממישור הבסיס, ומציבים $V=\\frac{S\\cdot h}{3}$ (או $S\\cdot h$).' },
    { re: /זווית עם הבסיס|זווית בין מישורים|זווית עם מישור/, units: ['space/01-angles-in-solids/01-line-and-base', 'space/01-angles-in-solids/04-angle-between-planes', 'space/01-angles-in-solids/06-exam-angles'], step: 'מאתרים את עקב הגובה לבסיס, בונים משולש ישר זווית מתאים ומשתמשים בטריגונומטרייה או בווקטורים.' },
  ],
  complex: [
    { re: /שורשים|ממעלה|מצולע|משושה|איחוד פתרונות/, units: ['complex/05-roots/01-nth-roots', 'complex/05-roots/02-regular-polygon', 'complex/05-roots/03-polygon-to-equation', 'complex/05-roots/06-combined'], step: 'עוברים להצגה קוטבית ומוצאים את כל $n$ השורשים $z_k=\\sqrt[n]{R}\\,\\text{cis}\\frac{\\varphi+360^\\circ k}{n}$; הם קודקודי מצולע משוכלל.' },
    { re: /חזקה|חזקות|דה־מואבר|מדומה|ממשי/, units: ['complex/04-de-moivre/01-theorem', 'complex/04-de-moivre/02-high-powers', 'complex/04-de-moivre/03-real-or-imaginary', 'complex/04-de-moivre/05-combined'], step: 'מפעילים דה־מואבר $(r\\,\\text{cis}\\,\\theta)^n=r^n\\,\\text{cis}(n\\theta)$ ובודקים מתי הזווית כפולה של $180^\\circ$ (ממשי) או $90^\\circ+180^\\circ k$ (מדומה טהור).' },
    { re: /קוטבית|הופכי|סיבוב|מתיחה|מודול וארגומנט|זווית ורדיוס/, units: ['complex/03-polar-form/03-product-and-quotient', 'complex/03-polar-form/05-rotation-by-angle', 'complex/03-polar-form/07-inverse-quadrilateral', 'complex/03-polar-form/08-combined'], step: 'בהצגה קוטבית: כפל הוא מתיחה וסיבוב, הופכי הוא $\\frac{1}{r}\\,\\text{cis}(-\\theta)$, וסיבוב ב־$\\alpha$ הוא כפל ב־$\\text{cis}\\,\\alpha$.' },
    { re: /צמוד|ריבועית|דו־ריבועית|משוואה|פסילת פתרונות/, units: ['complex/06-equations/01-complex-quadratic', 'complex/06-equations/02-conjugate-equations', 'complex/06-equations/04-substitution', 'complex/06-equations/06-combined'], step: 'במשוואות עם $z$ ו־$\\overline{z}$ מציבים $z=a+bi$ או משתמשים ב־$z\\overline{z}=|z|^2$; במשוואות מנה בודקים ופוסלים מאפסי מכנה.' },
    { re: /מקום גאומטרי|אנך אמצעי|מעגל|פרבולה/, units: ['complex/07-loci/01-circle', 'complex/07-loci/02-perpendicular-bisector', 'complex/07-loci/05-conics', 'complex/07-loci/07-combined'], step: 'מתרגמים את התנאי על $z=x+yi$ למרחקים במישור גאוס (מעגל, אנך אמצעי או חתך חרוט).' },
    { re: /שטח|מרובע|מעוין|מלבן|ריבוע|משולש|ישר דרך הראשית/, units: ['complex/02-gauss-plane/02-distance', 'complex/02-gauss-plane/04-areas', 'complex/02-gauss-plane/06-combined'], step: 'מציירים את הנקודות במישור גאוס ומשתמשים באורכים $|z_1-z_2|$, בזוויות בין קרניים ובנוסחת שטח משולש/מצולע.' },
    { re: /מכפלה|מנה|סכום פתרונות/, units: ['complex/01-algebraic-form/02-add-multiply', 'complex/01-algebraic-form/03-division', 'complex/05-roots/05-sum-and-product'], step: 'מפשטים מכפלות ומנות בצורה אלגברית או קוטבית, וזוכרים שסכום שורשי $z^n=w$ הוא $0$ ($n\\ge2$).' },
  ],
  'complex-sequences': [
    { re: /מנה|איבר ראשון|איברים במרחק|קשר בין איברים/, units: ['complex-sequences/01-spirals/02-general-term', 'complex-sequences/01-spirals/03-find-q', 'sequences/01-basics/03-two-terms'], step: 'מחלקים איבר באיבר לקבלת $q^{m-k}=\\frac{a_m}{a_k}$, עוברים להצגה קוטבית ורושמים את כל השורשים המרוכבים של $q$.' },
    { re: /סכום|פולינום|מכפלות|מנורמלים/, units: ['complex-sequences/02-sums/01-finite-sum', 'complex-sequences/02-sums/02-zero-sum', 'complex-sequences/03-roots-as-sequence/03-polynomial-by-sum', 'sequences/02-finite-sum/01-formula'], step: 'מפעילים את נוסחת הסכום $S_n=\\frac{a_1(q^n-1)}{q-1}$; מתאפס בדיוק כש־$q^n=1$ ($q\\ne1$), ותמיד פוסלים את מאפס המכנה.' },
    { re: /שורשים|מחזוריות|מעגל היחידה/, units: ['complex-sequences/03-roots-as-sequence/01-solutions-as-terms', 'complex-sequences/03-roots-as-sequence/04-combined'], step: 'שורשי $z^n=w$ יוצרים סדרה הנדסית עם מנה $q=\\text{cis}\\frac{360^\\circ}{n}$, ולכן $q^n=1$ והאיברים חוזרים כל $n$ צעדים.' },
    { re: /ממשיים|מדומים|ארגומנט/, units: ['complex-sequences/01-spirals/05-real-or-imaginary', 'complex-sequences/04-exam-strategy/03-derived-sequences'], step: 'כותבים $\\arg a_n=\\arg a_1+(n-1)\\arg q$ ובודקים מתי הזווית כפולה של $180^\\circ$ (ממשי) או $90^\\circ+180^\\circ k$ (מדומה טהור).' },
    { re: /שטח|יחס שטחים|מצולע|משולש|מרובע|חפיפת/, units: ['complex-sequences/01-spirals/06-rays-and-polygons', 'complex-sequences/04-exam-strategy/02-areas'], step: 'מעבר ל־$k$ האיברים הבאים כופל כל קודקוד ב־$q^k$, ולכן האורכים גדלים פי $|q|^k$ והשטח פי $|q|^{2k}$.' },
    { re: /מעגל|מקום גאומטרי|צמוד/, units: ['complex-sequences/04-exam-strategy/04-loci-and-parameters', 'complex-sequences/04-exam-strategy/05-full-questions'], step: 'משתמשים ב־$z_n\\overline{z_n}=|z_n|^2$ (סדרת מודולים ממשית) ומתרגמים תנאים על $a_1,q$ למקום גאומטרי במישור גאוס.' },
  ],
  'exp-log': [
    { re: /גרף הנגזרת|שחזור|סקיצת הנגזרת|הקדומה|פונקציית שטח צבור|פונקציית אינטגרל|נגזרותיה/, units: ['exp-log/05-derivative-graphs/01-read-derivative', 'exp-log/05-derivative-graphs/02-area-under-derivative', 'exp-log/05-derivative-graphs/03-combined'], step: 'קוראים מסימן $f\'$ את תחומי העלייה/ירידה והקיצון של $f$, ומעלייה/ירידה של $f\'$ את הקעירות והפיתול.' },
    { re: /הופכית כפלית|1 חלקי ln|מכנה/, units: ['exp-log/03-investigation/06-reciprocal', 'exp-log/03-investigation/07-log-in-denominator'], step: 'לפונקציה $\\frac{1}{f(x)}$: אפסים של $f$ הופכים לאסימפטוטות אנכיות, מקסימום למינימום, ותחומי עלייה וירידה מתהפכים.' },
    { re: /הזזה|ערך מוחלט|זוגיות|אי־זוגית|התאמת גרפים|בחירת גרף|קריאת גרפים/, units: ['exp-log/03-investigation/03-sketch', 'exp-log/03-investigation/04-symmetry-and-absolute', 'exp-log/03-investigation/05-transformations'], step: 'בודקים סימטריה ($f(-x)=\\pm f(x)$) וטרנספורמציות גרף (הזזה, שיקוף, ערך מוחלט) כדי לקשר בין הגרפים בלי לגזור מחדש.' },
    { re: /אסימפטוט|קעירות|פיתול|קיצון|חקירה|מספר פתרונות/, units: ['exp-log/03-investigation/01-asymptotes', 'exp-log/03-investigation/02-extrema', 'exp-log/03-investigation/08-combined'], step: 'חוקרים תחום, אסימפטוטות בגבולות התחום ובאינסוף, נקודות קיצון ($f\'=0$) וקעירות/פיתול ($f\'\'=0$).' },
    { re: /שטח|אינטגרל|קדומה|הצבה|נפח גוף סיבוב/, units: ['exp-log/04-integrals/01-basic', 'exp-log/04-integrals/02-inner-derivative', 'exp-log/04-integrals/03-area', 'exp-log/04-integrals/04-given-primitive', 'exp-log/04-integrals/05-without-computing', 'exp-log/04-integrals/06-combined'], step: 'מזהים תבנית נגזרת פנימית ($u\'e^u$ או $\\frac{u\'}{u}$) או גוזרים קדומה נתונה, ומחשבים שטח כ־$\\int_a^b(\\text{עליון}-\\text{תחתון})\\,dx$.' },
    { re: /מקסימלי|קיצון של מרחק/, units: ['exp-log/06-optimization/01-objective', 'exp-log/06-optimization/02-distance', 'exp-log/06-optimization/03-combined'], step: 'בונים פונקציית מטרה במשתנה אחד, גוזרים ומשווים לאפס, ומוודאים שהקיצון הוא מקסימום/מינימום בתחום.' },
    { re: /ln|לוגריתם|תחום/, units: ['exp-log/02-logarithmic/01-domain', 'exp-log/02-logarithmic/02-rules-and-equations', 'exp-log/02-logarithmic/03-derivative', 'exp-log/02-logarithmic/04-combined'], step: 'בפונקציות עם $\\ln$: קובעים תחום הגדרה (תוכן הלוגריתם חיובי והמכנה שונה מאפס) וגוזרים לפי $(\\ln u)\'=\\frac{u\'}{u}$.' },
    { re: /מעריכית|חזקה/, units: ['exp-log/01-exponential/01-equations', 'exp-log/01-exponential/02-derivative', 'exp-log/01-exponential/04-combined'], step: 'בפונקציות מעריכיות: מוציאים $e^{u}$ כגורם משותף בנגזרת (תמיד חיובי, ולכן הסימן נקבע רק על ידי הגורם השני).' },
  ],
  // Not directly primary topics in EXAM_MAP, but included so Record<TopicId, Rule[]> is exhaustive.
  sequences: [],
  space: [],
  growth: [],
};

const FALLBACK_UNIT: Record<TopicId, string> = {
  analytic: 'analytic/05-loci/08-combined',
  vectors: 'vectors/05-distances/08-combined',
  complex: 'complex/06-equations/06-combined',
  'complex-sequences': 'complex-sequences/04-exam-strategy/05-full-questions',
  'exp-log': 'exp-log/03-investigation/08-combined',
  sequences: 'sequences/01-basics/07-combined',
  space: 'space/02-areas-and-volumes/08-exam-volumes',
  growth: 'growth/01-models/08-bagrut',
};

const lessonOf = (unitId: string) => unitId.split('/').slice(0, 2).join('/');
const topicOfUnit = (unitId: string) => unitId.split('/')[0] as TopicId;

const REAL = new Map(REAL_QUESTIONS.map((q) => [q.id, q]));

/** Units come from the per-part record in exam-questions.ts. The keyword rules only choose the reminders:
 * a rule counts when it matches the skills and one of its lessons is really used in the question. */
function mapQuestion(s: ExamSitting, q: ExamQuestion): BagrutLink {
  const real = REAL.get(`${sittingKey(s)}-${q.n}`);
  if (!real) throw new Error(`No record in exam-questions.ts for ${sittingKey(s)} question ${q.n}`);
  const units = [...new Set(real.parts.flatMap((p) => p.units))];
  if (!units.length) units.push(FALLBACK_UNIT[q.topic]);
  const used = new Set(units.map(lessonOf));
  const joined = q.skills.join(' | ');
  const steps = (RULES[q.topic] ?? [])
    .filter((rule) => rule.re.test(joined) && rule.units.some((u) => used.has(lessonOf(u))))
    .map((rule) => rule.step);
  if (!steps.length) steps.push('מפרקים את השאלה לסעיפים, מזהים את הנתונים הגאומטריים או האלגבריים ומיישמים את נוסחאות הנושא.');

  const lessons = [...new Set(units.map(lessonOf))].filter((l) => ALL_LESSONS.includes(l));
  const topics = [...new Set<TopicId>([q.topic, ...units.map(topicOfUnit)])];
  const sol = findSolution(s);
  const folder = sittingKey(s).split('-')[2]!;

  // Extra detailed walkthroughs from resources.json (e.g. summer 2019 Q3 on isrageo)
  let extraSolution: { url: string; label: string } | undefined;
  if (s.exam === '582' && s.year === 2019 && s.season === 'summer' && s.moed === 'מועד א' && q.n === 3) {
    const blog = RESOURCES.find((r) => r.url.includes('isrageo.blogspot.com'));
    if (blog) extraSolution = { url: blog.url, label: 'פתרון מוסבר צעד־אחר־צעד (isrageo)' };
  }
  const guyai = GUYAI_SITTINGS[sittingKey(s)];
  if (guyai) extraSolution = { url: `${guyai}#q${q.n}`, label: 'פתרון השאלה (GuyAI, פתוח לכולם)' };

  return {
    id: `${s.exam}-${s.year}-${folder}-q${q.n}`,
    exam: s.exam,
    year: s.year,
    season: s.season,
    moed: s.moed,
    sittingLabel: sittingLabel(s),
    n: q.n,
    topic: q.topic,
    topics,
    skills: q.skills,
    asks: real.asks,
    parts: real.parts,
    outside: real.outside,
    page: real.page,
    examUrl: real.paper,
    solutionUrl: sol.url,
    solutionLabel: sol.label,
    answersUrl: real.answers,
    hasDirectSolution: sol.direct,
    extraSolution,
    lessons,
    units,
    steps,
  };
}

/** All Bagrut questions from EXAM_MAP, newest first (572 before 582 within the same sitting). */
export const BAGRUT_LINKS: BagrutLink[] = EXAM_MAP
  .flatMap((s) => s.questions.map((q) => mapQuestion(s, q)))
  .sort((a, b) => (b.year - a.year) || (Number(b.season === 'summer') - Number(a.season === 'summer')) || (a.exam === '572' ? -1 : 1) - (b.exam === '572' ? -1 : 1));

/** Questions with a part outside the 2027 focus go last. */
const focusFirst = (list: BagrutLink[]) => [...list.filter((q) => !q.outside), ...list.filter((q) => q.outside)];
export const bagrutForTopic = (topicId: TopicId) => BAGRUT_LINKS.filter((q) => q.topics.includes(topicId));
export const bagrutForLesson = (lessonId: string) => focusFirst(BAGRUT_LINKS.filter((q) => q.lessons.includes(lessonId)));

/** Units about whole questions of the topic rather than one technique. */
const WHOLE_TOPIC: Record<string, TopicId> = {
  'complex-sequences/04-exam-strategy/01-recognise': 'complex-sequences',
  'complex-sequences/04-exam-strategy/05-full-questions': 'complex-sequences',
};
/** Questions with a part that uses the unit. The closing "combined" unit of a lesson also gets questions that need two or more of its units. */
export function bagrutForUnit(unitId: string): BagrutLink[] {
  const topic = WHOLE_TOPIC[unitId];
  if (topic) return focusFirst(BAGRUT_LINKS.filter((q) => q.topic === topic));
  const direct = focusFirst(BAGRUT_LINKS.filter((q) => q.units.includes(unitId)));
  if (direct.length > 1 || !/combined|exam-/.test(unitId)) return direct;
  const whole = BAGRUT_LINKS.filter((q) => !direct.includes(q) && q.units.filter((u) => lessonOf(u) === lessonOf(unitId)).length > 1);
  return [...direct, ...focusFirst(whole)];
}
export const solutionForSitting = (s: ExamSitting) => findSolution(s);
