/** Facts about exam 572 (35572). `official` = read directly from a Ministry of Education document. */
export interface ExamFact {
  value: string; source: string; official: boolean;
  asOf?: string;                                     // version date printed on (or of) the source document
  note?: string;
  slot?: { date: string; start?: string; end?: string }; // ISO date, local Israel time
}
const EXAMS = 'https://meyda.education.gov.il/files/Exams';
const MATH = 'https://meyda.education.gov.il/files/Pop/0files/matmatika/Chativa-Elyona';
const COVER = 'https://meyda.education.gov.il/sheeloney_bagrut/2026/6/HEB/35572.PDF';

export const EXAM_INFO = {
  code: '35572',
  duration: { value: 'שעתיים וחצי', source: `${MATH}/mafmar/exams-time.pdf`, official: true, asOf: '2026-08-23',
    note: 'ללא תוספת זמן.' },
  structure: { value: 'שני פרקים, חמש שאלות. עונים על שלוש, לפחות אחת מכל פרק.', source: 'https://meyda.education.gov.il/files/portal_talmidim/mikud/2027/math.pdf', official: true,
    note: 'אם עונים על יותר משלוש שאלות, נבדקות רק שלוש התשובות הראשונות במחברת.' },
  chapters: { value: 'פרק א: גאומטרייה אנליטית, וקטורים, טריגונומטרייה במרחב, מספרים מרוכבים. פרק ב: גדילה ודעיכה, פונקציות מעריכיות ולוגריתמיות.', source: COVER, official: true, asOf: '2026-05' },
  points: { value: '33.33 נקודות לכל שאלה', source: `${MATH}/mafmar/exams-time.pdf`, official: true, asOf: '2026-08-23' },
  adapted: { value: 'שאלון מותאם: שלוש שאלות ללא הגבלת פרקים, 35 נקודות לשאלה', source: `${MATH}/mafmar/exams-time.pdf`, official: true, asOf: '2026-08-23' },
  weight: { value: '40% מהציון הסופי ב־5 יחידות (571: 60%)', source: `${EXAMS}/PossibleCombinationsMathExams102026.pdf`, official: true, asOf: '2026-10',
    note: 'הנתון 35% שמופיע באתרים שונים נכון רק כשהשאלון מצורף לציון של 4 יחידות.' },
  removed: { value: 'לא ייכללו ב־2027: גליל, חרוט וכדור; מרוכבים עם סדרה חשבונית; אינטגרל של פונקציות טריגונומטריות או פונקציות שורש; בעיות קיצון עם פונקציה טריגונומטרית או אינטגרל.', source: 'https://meyda.education.gov.il/files/portal_talmidim/mikud/2027/math.pdf', official: true,
    note: 'מרוכבים עם סדרה הנדסית נשארו בחומר.' },
  aids: { value: 'מחשבון לא גרפי, בלי שימוש באפשרויות תכנות, ודפי הנוסחאות ל־5 יחידות שמצורפים לשאלון.', source: COVER, official: true, asOf: '2026-05',
    note: 'לפי שער השאלון של קיץ 2026. ההוראות הקובעות הן אלה שיודפסו על השאלון שתקבלו.' },
  formulaSheet: { value: 'דפי נוסחאות ל־5 יחידות, תוכנית חדשה', source: `${MATH}/new-curriculum/5-MATH-Formula_NEW.pdf`, official: true },
  winter: { value: 'יום שני, 11.1.2027, 10:00 עד 12:30', source: `${EXAMS}/LuachWinExams2027HOURS.xlsx`, official: true, asOf: '2026-12-15',
    slot: { date: '2027-01-11', start: '10:00', end: '12:30' },
    note: 'לוח השעות הסופי, מעודכן ל־15.12.2026. באתרים פרטיים מופיעה עדיין השעה הישנה, 09:00. שאלון 571 נבחן למחרת, 12.1.2027, בשעות 13:00 עד 16:45.' },
  summerA: { value: 'יום רביעי, 26.5.2027 (טיוטה). השעה טרם פורסמה.', source: `${EXAMS}/LuachSumExams2027Tyota.pdf`, official: true, asOf: '2026-11-29',
    slot: { date: '2027-05-26' },
    note: 'הטיוטה מציגה יום אחד בלבד למתמטיקה ואינה מפרטת שאלונים. ייתכנו שינויים.' },
  summerB: { value: 'מועד ב: יום חמישי, 8.7.2027 (טיוטה). השעה טרם פורסמה.', source: `${EXAMS}/LuachSumExams2027Tyota.pdf`, official: true, asOf: '2026-11-29',
    slot: { date: '2027-07-08' }, note: 'טיוטה, ייתכנו שינויים.' },
} satisfies Record<string, ExamFact | string>;
/** Live Ministry page that always links to the current schedules. */
export const EXAM_SCHEDULE_PAGE = 'https://exams.education.gov.il/';
