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
  { title: 'מאגר בגרויות 572 ו־582 ומבחני דוגמה', url: 'https://kibinimatika.org/2026/02/sheelon572/', source: 'קיבינימטיקה', topic: 'exam', kind: 'solution', solved: true },
  { title: 'בגרויות 582 ו־572 עם פתרון כתוב', url: 'https://www.m-math.co.il/5/582/exam-582/', source: 'לומדים מתמטיקה', topic: 'exam', kind: 'solution', solved: true },
];

export const RESOURCES: Resource[] = [...OFFICIAL_DOCS, ...OFFICIAL_EXAMS, ...EXAM_SITES];
