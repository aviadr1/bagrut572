import type { Resource } from './types';

const MOE = 'משרד החינוך';
const BAGRUT = 'https://meyda.education.gov.il/sheeloney_bagrut';
const POP = 'https://meyda.education.gov.il/files/Pop/0files/matmatika/Chativa-Elyona';

/* ---------- Official exams and solutions ----------
 * Ministry file layout: <year>/<sitting folder>/HEB/<code>.pdf. Labels were read off each cover page. */
type Sitting = [code: '35572' | '35582', year: number, folder: number, label: string, solved: boolean];
const SITTINGS: Sitting[] = [
  ['35572', 2026, 8, 'קיץ 2026, מועד ב', true], ['35572', 2026, 6, 'קיץ 2026, מועד א', true], ['35572', 2026, 1, 'חורף 2026', true],
  ['35572', 2025, 8, 'קיץ 2025, מועד ב', true], ['35572', 2025, 6, 'קיץ 2025, מועד א', true], ['35572', 2025, 1, 'חורף 2025', true],
  ['35572', 2024, 8, 'קיץ 2024, מועד ב', true], ['35572', 2024, 6, 'קיץ 2024, מועד א', true], ['35572', 2024, 1, 'חורף 2024', true],
  ['35572', 2023, 8, 'קיץ 2023, מועד ב', false], ['35572', 2023, 6, 'קיץ 2023, מועד א', false], ['35572', 2023, 1, 'חורף 2023', true],
  ['35582', 2026, 8, 'קיץ 2026, מועד ב', true], ['35582', 2026, 6, 'קיץ 2026, מועד א', true], ['35582', 2026, 1, 'חורף 2026', true],
  ['35582', 2025, 8, 'קיץ 2025, מועד ב', true], ['35582', 2025, 6, 'קיץ 2025, מועד א', true], ['35582', 2025, 1, 'חורף 2025', true],
  ['35582', 2024, 8, 'קיץ 2024, מועד ב', true], ['35582', 2024, 6, 'קיץ 2024, מועד א', true], ['35582', 2024, 1, 'חורף 2024', true],
  ['35582', 2023, 8, 'קיץ 2023, מועד ב', true], ['35582', 2023, 6, 'קיץ 2023, מועד א', true], ['35582', 2023, 1, 'חורף 2023', true],
  ['35582', 2022, 8, 'קיץ 2022, מועד ב', true], ['35582', 2022, 6, 'קיץ 2022, מועד א', true],
  ['35582', 2022, 2, 'חורף 2022, נבצרים', false], ['35582', 2022, 1, 'חורף 2022', true],
  ['35582', 2021, 9, 'קיץ 2021, מועד מיוחד', false], ['35582', 2021, 8, 'קיץ 2021, מועד ב', true], ['35582', 2021, 6, 'קיץ 2021, מועד א', true],
  ['35582', 2021, 3, 'חורף 2021, מועד מאוחר', true], ['35582', 2021, 2, 'חורף 2021, נבצרים', false], ['35582', 2021, 1, 'חורף 2021', true],
  ['35582', 2020, 8, 'קיץ 2020, מועד ב', true], ['35582', 2020, 6, 'קיץ 2020, מועד א', true], ['35582', 2020, 1, 'חורף 2020', true],
  ['35582', 2019, 8, 'קיץ 2019, מועד ב', true], ['35582', 2019, 6, 'קיץ 2019, מועד א', true], ['35582', 2019, 1, 'חורף 2019', true],
  ['35582', 2018, 8, 'קיץ 2018, מועד ב', true], ['35582', 2018, 6, 'קיץ 2018, מועד א', true], ['35582', 2018, 1, 'חורף 2018', false],
  ['35582', 2017, 8, 'קיץ 2017, מועד ב', false], ['35582', 2017, 6, 'קיץ 2017, מועד א', false], ['35582', 2017, 1, 'חורף 2017', false],
];
const OFFICIAL_EXAMS: Resource[] = SITTINGS.flatMap(([code, year, folder, label, solved]) => {
  const short = code.slice(2);
  const base = { source: MOE, topic: 'exam' as const, year: String(year) };
  const exam: Resource = { ...base, title: `בגרות ${short}: ${label}`, url: `${BAGRUT}/${year}/${folder}/HEB/${code}.pdf`, kind: 'exam', solved };
  const sol: Resource = { ...base, title: `פתרון ${short}: ${label}`, url: `${BAGRUT}/Pitronot_bagrut/${year}/${folder}/pitron-0${code}-00-HEB.pdf`, kind: 'solution', solved: true, note: 'הצעת פתרון מטעם המשרד.' };
  return solved ? [exam, sol] : [exam];
});

const OFFICIAL_DOCS: Resource[] = [
  { title: 'דפי נוסחאות ל־5 יחידות, תוכנית חדשה', url: `${POP}/new-curriculum/5-MATH-Formula_NEW.pdf`, source: MOE, topic: 'exam', kind: 'formula-sheet', note: 'הדפים שמצורפים לשאלון 572. כדאי לתרגל איתם מהיום.' },
  { title: 'מיקוד 2027 במתמטיקה: כל השאלונים', url: 'https://meyda.education.gov.il/files/portal_talmidim/mikud/2027/math.pdf', source: MOE, topic: 'exam', kind: 'summary', year: '2027', note: 'שאלון 35572 בעמוד האחרון.' },
  { title: 'הנושאים שלא יילמדו בתשפ"ז', url: `${POP}/mafmar/Topics-not-be-taught-in-Tashpaz.pdf`, source: MOE, topic: 'exam', kind: 'summary', year: '2027', note: 'מסמך הפיקוח על הוראת המתמטיקה. 572 בסוף המסמך.' },
  { title: 'חוקי מענה ומשך הבחינות, תשפ"ז', url: `${POP}/mafmar/exams-time.pdf`, source: MOE, topic: 'exam', kind: 'summary', year: '2027' },
  { title: 'עקרונות לכתיבת פתרונות בבגרות', url: `${POP}/ekronot-anhayot-bdika-bagrut.pdf`, source: MOE, topic: 'exam', kind: 'summary', note: 'מה הבודקים מצפים לראות כתוב במחברת.' },
  { title: 'המלצות הוראה ל־5 יחידות, תשפ"ז', url: `${POP}/mafmar/5-points-tashpaz.pdf`, source: MOE, topic: 'exam', kind: 'summary', year: '2027' },
  { title: 'התוכנית החדשה ומאגר שאלוני 35572', url: 'https://pop.education.gov.il/tchumey_daat/matmatika/chativa-elyona/teaching-mathematics/new-curriculum/', source: MOE, topic: 'exam', kind: 'course' },
];

/* ---------- Written solutions, mock exams and collections ---------- */
const mel = (slug: string) => `https://www.melumad.co.il/${slug}/`;
const mick = (slug: string) => `https://mickmath.co.il/${slug}`;
const EXAM_SITES: Resource[] = [
  { title: 'טבלת מיקוד 572: מה נשאר ומה ירד', url: 'https://roygeva.co.il/wp-content/uploads/2026/10/mikud-bagrut-2027-572.pdf', source: 'רועי גבע', topic: 'exam', kind: 'summary', year: '2027', note: 'פירוט נוח לפי נושאים. המסמך הקובע הוא של משרד החינוך.' },
  { title: 'כל בגרויות 572 עם פתרון מלא', url: mel('מבחני-בגרות-במתמטיקה-שאלון-572'), source: 'מלומד', topic: 'exam', kind: 'solution', solved: true },
  { title: 'כל בגרויות 572 ו־582 עם סרטוני פתרון', url: mick('topic-category/5-units-math-grade-12/exams-572'), source: 'המרחב המתמטי', topic: 'exam', kind: 'solution', solved: true },
  { title: 'בגרויות 582 ו־572 עם פתרון כתוב', url: 'https://www.m-math.co.il/5/582/exam-582/', source: 'לומדים מתמטיקה', topic: 'exam', kind: 'solution', solved: true },
];

/* ---------- Mock exams ---------- */
const MOCKS: Resource[] = Array.from({ length: 10 }, (_, i) => ({
  title: `מתכונת 572 מספר ${i + 1} עם פתרון`, url: `https://www.guyai.co.il/bagrut/math/572/mock-${i + 1}`, source: 'GuyAI', topic: 'exam', kind: 'matkonet', solved: true,
}));

/* ---------- By topic. Rows: title, url, source, kind, optional extras ---------- */
type Row = [title: string, url: string, source: string, kind: Resource['kind'], extra?: Pick<Resource, 'note' | 'solved' | 'year'>];
const rows = (topic: Resource['topic'], list: Row[]): Resource[] => list.map(([title, url, source, kind, extra]) => {
  const note = [source === MEL && 'חלק מהתוכן באתר בתשלום.', extra?.note].filter(Boolean).join(' ');
  return { title, url, source, topic, kind, ...extra, ...(note && { note }) };
});
const mm = (slug: string) => `https://www.m-math.co.il/5/582/${slug}/`;
const guy = (slug: string) => `https://www.guyai.co.il/math-summaries/${slug}`;
const gool = (file: string) => `https://bagrut.gool.co.il/Academic/DownloadBook?file=807_${file}.pdf`;
const geo = (id: string) => `https://www.geogebra.org/m/${id}`;
const khan = (path: string) => `https://www.khanacademy.org/math/${path}`;
const PRE = 'precalculus/x9e81a4f98389efdf:';
const ALG = 'algebra/x2f8bb11595b61c86:';
const MEL = 'מלומד', MICK = 'המרחב המתמטי', MM = 'לומדים מתמטיקה', GUY = 'GuyAI', GOOL = 'GOOL', KHAN = 'Khan Academy', GEO = 'GeoGebra';
const EN = { note: 'באנגלית.' };
const ANSWERS = { solved: true, note: 'PDF עם סיכום, תרגילים ותשובות סופיות.' };

const BY_TOPIC: Resource[] = [
  ...rows('sequences', [
    ['האיבר הכללי של סדרה הנדסית', mick('topic/general-term-of-a-geometric-sequence-5-units'), MICK, 'course'],
    ['סכום סדרה הנדסית', mick('topic/sum-of-a-geometric-sequence-5-units'), MICK, 'course'],
    ['סדרה הנדסית אינסופית', mick('topic/infinite-geometric-sequence-5-units'), MICK, 'course'],
    ['שאלות בגרות בסדרה הנדסית', mick('topic/bagrut-geometric-sequence-5-units'), MICK, 'worksheet'],
    ['סיכום סדרה הנדסית', guy('g11-5u/g11-5u-geom'), GUY, 'summary'],
    ['סיכום סדרה הנדסית אינסופית', guy('g11-5u/g11-5u-geominf'), GUY, 'summary'],
    ['המשך סדרות הנדסיות', khan(`${ALG}sequences/x2f8bb11595b61c86:introduction-to-geometric-sequences/e/geometric_sequences_1`), KHAN, 'worksheet', EN],
    ['שימוש בנוסחאות של סדרה הנדסית', khan(`${ALG}sequences/x2f8bb11595b61c86:introduction-to-geometric-sequences/e/geometric_sequences_2`), KHAN, 'worksheet', EN],
    ['נוסחת נסיגה לסדרה הנדסית', khan(`${ALG}sequences/x2f8bb11595b61c86:constructing-geometric-sequences/e/recursive-formulas-for-geometric-sequences`), KHAN, 'worksheet', EN],
    ['נוסחת הסכום של סדרה הנדסית', khan(`${PRE}series/x9e81a4f98389efdf:geo-series/e/geometric-series-formula`), KHAN, 'worksheet', EN],
    ['סכומים סופיים בכתיב סיגמא', khan(`${PRE}series/x9e81a4f98389efdf:geo-series-notation/e/geometric-series--1`), KHAN, 'worksheet', EN],
  ]),
  ...rows('complex', [
    ['מספרים מרוכבים: סיכום, תרגילים ותשובות', gool('Complex_Numbers'), GOOL, 'worksheet', { solved: true, note: 'כולל פרק של שאלות עם סדרות.' }],
    ['מספרים מרוכבים בשאלון 572', mick('topic/complex-numbers-572'), MICK, 'course'],
    ['משפט דה־מואבר', mick('topic-category/5-units-math-grade-12/complex-numbers-5-units/de-moivre-theorems-5-units'), MICK, 'course'],
    ['משוואות ריבועיות במרוכבים', mick('topic/quadratic-equations-in-complex-numbers-5-units'), MICK, 'course'],
    ['מקומות גאומטריים במישור גאוס', mick('topic/geometric-loci-in-complex-numbers-5-units'), MICK, 'course'],
    ['שאלות בגרות במספרים מרוכבים', mick('topic/bagrut-complex-numbers-5-units'), MICK, 'worksheet'],
    ['תרגילים: פעולות במרוכבים', mel('מספרים-מרוכבים-תרגילים-פעולות'), MEL, 'worksheet'],
    ['תרגילים: משוואות במרוכבים', mel('מספרים-מרוכבים-משוואות-תרגילים'), MEL, 'worksheet'],
    ['תרגילים: מישור גאוס', mel('מספרים-מרוכבים-מישור-גאוס-תרגילים'), MEL, 'worksheet'],
    ['סיכום טכני: מספרים מרוכבים', mm('summary-complex-numbers-technical'), MM, 'summary'],
    ['נוסחת דה־מואבר', mm('de-moivres-formula'), MM, 'course'],
    ['שורשים מסדר n', mm('complex-numbers-n-roots'), MM, 'course'],
    ['מרוכבים וגאומטריה', mm('complex-numbers-geomtry'), MM, 'course'],
    ['סיכום הצגה קוטבית', khan(`${PRE}complex/x9e81a4f98389efdf:complex-mul-div-polar/a/complex-number-polar-form-review`), KHAN, 'summary', EN],
    ['איך נראות חזקות של מספר מרוכב', khan(`${PRE}complex/x9e81a4f98389efdf:complex-mul-div-polar/a/visualizing-complex-powers`), KHAN, 'summary', EN],
    ['חזקות של מספר מרוכב: יישומון', geo('xgsmyyvj'), GEO, 'course', EN],
  ]),
  ...rows('complex-sequences', [
    ['סדרה הנדסית במספרים מרוכבים', mick('topic/geometric-sequence-in-complex-numbers-5-units'), MICK, 'course'],
    ['מרוכבים וסדרות: הסבר ונוסחאות', mel('מספרים-מרוכבים-הסבר-סדרות'), MEL, 'summary', { note: 'החלק על סדרה חשבונית ירד במיקוד 2027.' }],
    ['מרוכבים וסדרות: שאלות בגרות פתורות', mel('מספר-מרוכב'), MEL, 'worksheet', { solved: true, note: 'שאלות עם סדרה חשבונית ירדו במיקוד 2027.' }],
    ['פתרון מלא: קיץ 2019, סדרה על מעגל היחידה', 'https://isrageo.blogspot.com/2020/01/5-2019-3.html', 'isrageo', 'solution', { solved: true, year: '2019' }],
    ['כופלים בספירלה', 'https://davidson.org.il/vod/wp-content/uploads/sites/2/2022/01/Koflim-baseprala_-mesparim-murcavim_teacher-4.pdf_new-4.pdf', 'מכון דוידסון', 'worksheet', { note: 'פעילות שרטוט: מה קורה כשכופלים שוב ושוב באותו מספר.' }],
    ['ספירלה של סכומים חלקיים', geo('cdqgfcyz'), GEO, 'course', EN],
    ['חזקות שיוצרות ספירלה', geo('fyxg2XTv'), GEO, 'course', EN],
    ['סכום הנדסי במישור המרוכב', geo('S3P6xMjQ'), GEO, 'course', EN],
  ]),
  ...rows('vectors', [
    ['וקטורים גאומטריים: סיכום ותרגילים', gool('Vectors_Geometric_Vectors'), GOOL, 'worksheet', ANSWERS],
    ['וקטורים אלגבריים: סיכום ותרגילים', gool('Vectors_Algebraic_Vectors'), GOOL, 'worksheet', ANSWERS],
    ['וקטורים בשאלון 572', mick('topic/vectors-572'), MICK, 'course'],
    ['שאלות בגרות בווקטורים אלגבריים', mick('topic/bagrut-algebraic-vectors-5-units'), MICK, 'worksheet'],
    ['תרגילים: הצגות של ישר ומישור', mel('וקטור-תרגול-הצגות'), MEL, 'worksheet'],
    ['תרגילים: מרחקים', mel('תרגול-וקטור-מרחקים'), MEL, 'worksheet'],
    ['תרגילים: זוויות', mel('וקטור-זוויות-תרגול'), MEL, 'worksheet'],
    ['וקטורים: הסברים ותרגילים', mm('vectors'), MM, 'course'],
    ['סיכום מרחקים במרחב', guy('g12-5u/g12-5u-dist3d'), GUY, 'summary'],
  ]),
  ...rows('space', [
    ['פירמידה ישרה: סיכום ותרגילים', gool('Spatial_Trigonometry_Standard_Pyramid'), GOOL, 'worksheet', ANSWERS],
    ['נפח, שטח מעטפת ושטח פנים', mick('topic/volume-lateral-area-and-surface-area-5-units'), MICK, 'course'],
    ['טריגונומטריה במרחב', mel('טריגונומטריה-במרחב-5-יח'), MEL, 'worksheet'],
    ['סיכום גופים במרחב', guy('g12-5u/g12-5u-solids'), GUY, 'summary', { note: 'גליל, חרוט וכדור ירדו במיקוד 2027.' }],
  ]),
  ...rows('analytic', [
    ['מקומות גאומטריים והוכחות: סיכום ותרגילים', gool('Analytic_Geometry_Geometric_Places_and_Proves'), GOOL, 'worksheet', ANSWERS],
    ['גאומטריה אנליטית בשאלון 572', mick('topic/analytic-geometry-572'), MICK, 'course'],
    ['שאלות בגרות באליפסה', mick('topic/bagrut-ellipse-5-units'), MICK, 'worksheet'],
    ['שאלות בגרות בפרבולה', mick('topic/bagrut-parabola-5-units'), MICK, 'worksheet'],
    ['מקומות גאומטריים עם היפרבולה', mick('topic/geometric-loci-with-hyperbola-5-units'), MICK, 'course'],
    ['אליפסה', mel('גיאומטריה-אנליטית-אליפסה'), MEL, 'worksheet'],
    ['פרבולה', mel('גיאומטריה-אנליטית-פרבולה'), MEL, 'worksheet'],
    ['מקומות גאומטריים', mel('גיאומטריה-אנליטית-מקומות-גיאומטריים'), MEL, 'worksheet'],
    ['גאומטריה אנליטית: הסברים ותרגילים', mm('analytic-geometry-5'), MM, 'course'],
  ]),
  ...rows('exp-log', [
    ['פונקציות מעריכיות: סיכום ותרגילים', gool('Differential_Calculus_Exponent_Functions'), GOOL, 'worksheet', ANSWERS],
    ['פונקציות לוגריתמיות: סיכום ותרגילים', gool('Differential_Calculus_Logarithmic_Functions'), GOOL, 'worksheet', ANSWERS],
    ['אינטגרלים: סיכום ותרגילים', gool('Integration_Calculus'), GOOL, 'worksheet', ANSWERS],
    ['פונקציה מעריכית בשאלון 572', mick('topic/exponential-function-572'), MICK, 'course'],
    ['פונקציית ln בשאלון 572', mick('topic/natural-log-function-572'), MICK, 'course'],
    ['אינטגרלים בשאלון 572', mick('topic/integrals-572'), MICK, 'course'],
    ['חקירת פונקציה לוגריתמית', mel('לוגריתמים-חקירת-פונקציה'), MEL, 'worksheet'],
    ['פונקציה מעריכית: הסברים ותרגילים', mm('e-function-5-units'), MM, 'course'],
    ['פונקציית ln: הסברים ותרגילים', mm('ln-function-5-units'), MM, 'course'],
  ]),
  ...rows('growth', [
    ['גידול ודעיכה: סיכום ותרגילים', gool('Algebra_Growth_Reduction_Problems'), GOOL, 'worksheet', ANSWERS],
    ['סיכום גידול ודעיכה', guy('g12-4u/g12-4u-growth'), GUY, 'summary', { note: 'נכתב ל־4 יחידות. העקרונות זהים.' }],
    ['גידול מעריכי מול דעיכה', khan(`${ALG}exponential-growth-decay/x2f8bb11595b61c86:exponential-decay/e/exponential-growth-vs-decay`), KHAN, 'worksheet', EN],
  ]),
];

export const RESOURCES: Resource[] = [...OFFICIAL_DOCS, ...OFFICIAL_EXAMS, ...EXAM_SITES, ...MOCKS, ...BY_TOPIC];
