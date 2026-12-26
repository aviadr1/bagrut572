import { MOED, type ExamPart, type RealQuestion } from './exam-questions.ts';

/** Questions from other official papers on topics that 572 rarely or never asks alone: geometric sequences (571, 581, 472, 482), growth and decay (472) and trigonometry in space (482).
 * Same rules as exam-questions.ts: read on the Ministry site, described in our own words, nothing copied. `outside` marks parts on arithmetic sequences, which this site does not teach.
 * From 2022 on most 581 papers repeat the 571 question and 482 repeats the 472 one, so each question is listed once. */
export type OtherExam = '571' | '581' | '472' | '482';
export interface OtherQuestion extends Omit<RealQuestion, 'exam'> { exam: OtherExam; /** Worked solution of the whole paper on Melumad, open to all. */ solution: string }
type Row = Pick<OtherQuestion, 'n' | 'page' | 'topic' | 'level' | 'asks'> & { outside?: boolean; parts: string[][] };

const BASE = 'https://meyda.education.gov.il/sheeloney_bagrut';
/** `answers` names the paper whose official answers file covers the question (571 of summer 2022 has none, 581 has the same question). All answers are on page 2. */
function paper(exam: OtherExam, year: number, folder: number, answers: OtherExam | null, melumad: string, rows: Row[]): OtherQuestion[] {
  return rows.map(({ parts, outside = false, ...q }) => ({
    id: `${exam}-${year}-${folder}-${q.n}`, exam, year, folder, moed: MOED[folder]!, outside, ...q,
    parts: parts.map(([labels, technique, ...units]): ExamPart => ({ parts: labels!, technique: technique!, units })),
    paper: `${BASE}/${year}/${folder}/HEB/35${exam}.pdf#page=${q.page}`,
    ...(answers && { answers: `${BASE}/Pitronot_bagrut/${year}/${folder}/pitron-035${answers}-00-HEB.pdf#page=2` }),
    solution: `https://www.melumad.co.il/${encodeURI(melumad)}/`,
  }));
}

/** Newest first. */
export const OTHER_QUESTIONS: OtherQuestion[] = [
  ...paper('571', 2026, 8, '571', 'פתרון-בגרות-571-ב-2026', [
    { n: 1, page: 3, topic: 'sequences', level: 2, asks: 'סעיף ד: שלוש צלעות של משולש ישר זווית הן סדרה הנדסית', parts: [
      ['ד', 'האיבר השני והשלישי בעזרת המנה, ואז משפט פיתגורס כמשוואה על המנה', 'sequences/01-basics/05-middle-term', 'sequences/01-basics/04-system'],
    ] },
    { n: 2, page: 4, topic: 'sequences', level: 3, asks: 'סדרה של סכומי שלושה איברים סמוכים, סדרה קבועה והחלפת סימנים', parts: [
      ['א', 'טווח המנה של סדרה יורדת שכל איבריה חיוביים', 'sequences/01-basics/01-find-ratio', 'sequences/03-infinite-sum/01-convergence'],
      ['ב', 'הוכחה שסכום של שלושה איברים סמוכים נותן סדרה הנדסית', 'sequences/01-basics/06-prove-geometric', 'sequences/04-recursion-and-subsequences/02-derived-sequences'],
      ['ג', 'מנה מתוך יחס בין שני סכומים אינסופיים', 'sequences/03-infinite-sum/03-find-ratio'],
      ['ד,ה', 'מנה של שתי סדרות שהיא קבועה, וסכום עם סימנים מתחלפים', 'sequences/04-recursion-and-subsequences/02-derived-sequences', 'sequences/04-recursion-and-subsequences/01-even-odd'],
    ] },
  ]),
  ...paper('482', 2026, 8, '482', 'פתרון-בגרות-482-ב-2026', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'פירמידה ישרה שבסיסה ריבוע, ופירמידה שנייה עם קודקוד על הגובה', parts: [
      ['א', 'צלע הבסיס מתוך הנפח והגובה', 'space/02-areas-and-volumes/02-pyramid'],
      ['ב', 'זווית בין מקצוע צדדי לבסיס', 'space/01-angles-in-solids/01-line-and-base'],
      ['ג', 'גובה של פירמידה שבסיסה חצי ריבוע מתוך זווית, ויחס בין נפחים', 'space/01-angles-in-solids/01-line-and-base', 'space/02-areas-and-volumes/04-from-angle-to-volume'],
    ] },
  ]),
  ...paper('472', 2026, 8, '472', 'פתרון-בגרות-472-ב-2026', [
    { n: 1, page: 2, topic: 'sequences', level: 1, outside: true, asks: 'סיפור עם שתי קבוצות שאוספות: אחת לפי סדרה הנדסית ואחת לפי חשבונית', parts: [
      ['א', 'מנה מתוך יחס בין שני איברים', 'sequences/01-basics/03-two-terms', 'sequences/01-basics/01-find-ratio'],
      ['ב', 'איבר ראשון מתוך סכום של שני איברים', 'sequences/01-basics/04-system'],
      ['ג', 'הפרש של סדרה חשבונית (לא נלמד באתר)'],
      ['ד', 'סכום של חמישה איברים והשוואה לסכום נתון', 'sequences/02-finite-sum/01-formula'],
    ] },
    { n: 3, page: 3, topic: 'growth', level: 2, asks: 'שתי אוכלוסיות שקטנות באחוז קבוע, ואחת מהן מתאוששת', parts: [
      ['א', 'למה הירידה בכמות אינה קבועה כשהאחוז קבוע', 'growth/01-models/01-model'],
      ['ב', 'אחוז ירידה מתוך שוויון בין שתי אוכלוסיות', 'growth/01-models/05-two-measurements', 'growth/01-models/06-compare'],
      ['ג', 'הזמן עד לכמות נתונה', 'growth/01-models/03-time'],
      ['ד', 'הזמן עד לגידול באחוז נתון', 'growth/01-models/02-percent-to-factor', 'growth/01-models/03-time'],
    ] },
  ]),
  ...paper('571', 2026, 6, '571', 'פתרון-בגרות-571-2026', [
    { n: 2, page: 4, topic: 'sequences', level: 3, asks: 'מכפלה של שתי סדרות אינסופיות עולות, ושלושה סכומים במשוואה אחת', parts: [
      ['א', 'הוכחה שמכפלת איברים מתאימים היא סדרה הנדסית', 'sequences/01-basics/06-prove-geometric', 'sequences/04-recursion-and-subsequences/02-derived-sequences'],
      ['ב', 'מנה מתוך קשר בין איברים', 'sequences/01-basics/02-general-term', 'sequences/01-basics/04-system'],
      ['ג', 'סימן האיבר הראשון ועלייה או ירידה לפי המנה', 'sequences/01-basics/01-find-ratio'],
      ['ד', 'איבר ראשון מתוך סכום של שלושה סכומים אינסופיים', 'sequences/03-infinite-sum/02-formula', 'sequences/03-infinite-sum/03-find-ratio'],
    ] },
  ]),
  ...paper('482', 2026, 6, '482', 'פתרון-בגרות-482-2026', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'תיבה שבסיסה ריבוע: משולש של אלכסוני פאות וחוצה זווית', parts: [
      ['א', 'צלע הבסיס מתוך הנפח, והיקף משולש של אלכסונים', 'space/02-areas-and-volumes/01-prism'],
      ['ב', 'זווית בין ישר לבסיס', 'space/01-angles-in-solids/01-line-and-base'],
      ['ג', 'שטח משולש בעזרת חוצה זווית', 'space/01-angles-in-solids/01-line-and-base', 'space/01-angles-in-solids/06-exam-angles'],
    ] },
  ]),
  ...paper('472', 2026, 6, '472', 'פתרון-בגרות-472-2026', [
    { n: 1, page: 2, topic: 'sequences', level: 1, outside: true, asks: 'ייצור ומכירה לפי ימים: ברובה סדרה חשבונית, ובסוף סדרה הנדסית', parts: [
      ['א,ב,ג', 'סדרה חשבונית (לא נלמד באתר)'],
      ['ד', 'איבר ראשון מתוך סכום של חמישה איברים ומנה', 'sequences/02-finite-sum/01-formula'],
    ] },
    { n: 3, page: 4, topic: 'growth', level: 2, asks: 'שני כלים שמספר המשתמשים בהם גדל, עם שני גרפים', parts: [
      ['א', 'כמות עתידית לפי אחוז גידול', 'growth/01-models/02-percent-to-factor'],
      ['ב', 'אחוז גידול מתוך יחס בין שתי מדידות', 'growth/01-models/05-two-measurements'],
      ['ג', 'התאמת גרף לתהליך לפי קצב הגידול', 'growth/01-models/06-compare'],
      ['ד,ה', 'כמות התחלתית, והזמן שבו הכמויות שוות', 'growth/01-models/01-model', 'growth/01-models/06-compare', 'growth/01-models/03-time'],
    ] },
  ]),
  ...paper('581', 2026, 1, '581', 'פתרון-בגרות-חורף-581-2026', [
    { n: 2, page: 2, topic: 'sequences', level: 3, outside: true, asks: 'סדרה הנדסית וסדרה חשבונית שנבנית ממנה, וסכום שתלוי במנה', parts: [
      ['א', 'הוכחה שהסדרה הנבנית היא חשבונית (לא נלמד באתר)'],
      ['ב', 'עלייה או ירידה לפי תחום המנה', 'sequences/01-basics/01-find-ratio'],
      ['ג', 'איבר ראשון בעזרת המנה מתוך סכום אינסופי', 'sequences/03-infinite-sum/02-formula', 'sequences/03-infinite-sum/03-find-ratio'],
      ['ד', 'סכום של סדרה חשבונית כמשוואה על המנה (לא נלמד באתר)'],
    ] },
  ]),
  ...paper('571', 2026, 1, '571', 'פתרון-בגרות-חורף-571-2026', [
    { n: 2, page: 4, topic: 'sequences', level: 3, asks: 'סכומי מקומות זוגיים ואי־זוגיים, וסדרה שנבנית מההופכי של מכפלת שכנים', parts: [
      ['א', 'מנה מתוך היחס בין סכום המקומות האי־זוגיים לזוגיים', 'sequences/04-recursion-and-subsequences/01-even-odd', 'sequences/03-infinite-sum/03-find-ratio'],
      ['ב,ג', 'איבר ראשון ואיבר כללי של הסדרה החדשה', 'sequences/04-recursion-and-subsequences/02-derived-sequences', 'sequences/01-basics/02-general-term'],
      ['ד', 'הוכחת נוסחה לסכום $n$ איברים', 'sequences/02-finite-sum/01-formula'],
    ] },
  ]),
  ...paper('482', 2026, 1, '482', 'פתרון-בגרות-חורף-482-2026', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'פירמידה ישרה שבסיסה מלבן, גובה פאה וזווית', parts: [
      ['א', 'גובה פאה מתוך שטח הפאה', 'space/02-areas-and-volumes/02-pyramid'],
      ['ב', 'צלע הבסיס מתוך הזווית בין גובה הפאה לבסיס', 'space/01-angles-in-solids/01-line-and-base', 'space/01-angles-in-solids/04-angle-between-planes'],
      ['ג', 'נפח הפירמידה', 'space/02-areas-and-volumes/04-from-angle-to-volume', 'space/02-areas-and-volumes/02-pyramid'],
      ['ד', 'קובייה לפי אלכסון פאה, ויחס נפחים', 'space/02-areas-and-volumes/01-prism'],
    ] },
  ]),
  ...paper('472', 2026, 1, '472', 'פתרון-בגרות-חורף-472-2026', [
    { n: 1, page: 2, topic: 'sequences', level: 1, outside: true, asks: 'מכירות שמוכפלות כל יום, ואחר כך תשלומים בסדרה חשבונית', parts: [
      ['א,ב', 'איבר ראשון מתוך סכום, וסכום של שבעה איברים', 'sequences/02-finite-sum/01-formula'],
      ['ג,ד', 'סדרה חשבונית (לא נלמד באתר)'],
    ] },
    { n: 3, page: 4, topic: 'growth', level: 2, asks: 'שני חומרים שמתקררים באחוז קבוע', parts: [
      ['א', 'השוואת אחוזי ירידה בלי לחשב', 'growth/01-models/06-compare'],
      ['ב', 'הזמן עד לערך נתון', 'growth/01-models/02-percent-to-factor', 'growth/01-models/03-time'],
      ['ג', 'אחוז ירידה מתוך מדידה אחרי כמה דקות', 'growth/01-models/05-two-measurements'],
      ['ד', 'ערך התחלתי, והזמן שבו שני הערכים שווים', 'growth/01-models/01-model', 'growth/01-models/06-compare'],
    ] },
  ]),
  ...paper('571', 2025, 8, '571', 'פתרון-בגרות-571-ב-2025', [
    { n: 2, page: 4, topic: 'sequences', level: 3, asks: 'סדרה עולה עם מנה בין 0 ל־1, וצירוף של שתי סדרות עם אותה מנה', parts: [
      ['א', 'סימן האיברים לפי המנה והעלייה', 'sequences/01-basics/01-find-ratio'],
      ['ב', 'הוכחה שצירוף של שתי סדרות עם אותה מנה הוא סדרה הנדסית', 'sequences/01-basics/06-prove-geometric', 'sequences/04-recursion-and-subsequences/02-derived-sequences'],
      ['ג', 'איבר ראשון מתוך יחס בין סכומים אינסופיים', 'sequences/03-infinite-sum/02-formula', 'sequences/03-infinite-sum/03-find-ratio'],
      ['ד', 'מנה מתוך ההפרש בין סכום הזוגיים לסכום האי־זוגיים', 'sequences/04-recursion-and-subsequences/01-even-odd'],
    ] },
  ]),
  ...paper('482', 2025, 8, '482', 'פתרון-בגרות-482-ב-2025', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'פירמידה ישרה שבסיסה מלבן, ופירמידה פנימית עם אותו בסיס', parts: [
      ['א', 'אלכסון הבסיס, וזווית בין מקצוע צדדי לבסיס', 'space/02-areas-and-volumes/02-pyramid', 'space/01-angles-in-solids/01-line-and-base'],
      ['ב', 'נפח הפירמידה', 'space/02-areas-and-volumes/02-pyramid', 'space/02-areas-and-volumes/04-from-angle-to-volume'],
      ['ג', 'גובה פנימי מתוך הפרש נפחים, וזווית במשולש חתך', 'space/02-areas-and-volumes/02-pyramid', 'space/01-angles-in-solids/06-exam-angles'],
    ] },
  ]),
  ...paper('472', 2025, 8, '472', 'פתרון-בגרות-472-ב-2025', [
    { n: 1, page: 2, topic: 'sequences', level: 1, outside: true, asks: 'הפקדות בסדרה חשבונית, ובסוף תשלומים בסדרה הנדסית', parts: [
      ['א,ב', 'סדרה חשבונית (לא נלמד באתר)'],
      ['ג', 'תשלום ראשון מתוך סכום של ארבעה איברים', 'sequences/02-finite-sum/01-formula'],
    ] },
    { n: 3, page: 3, topic: 'growth', level: 2, asks: 'שני שירים שמספר ההאזנות להם גדל, ואחד מהם מתחיל לרדת', parts: [
      ['א', 'התאמת גרף לתהליך לפי אחוז הגידול', 'growth/01-models/06-compare'],
      ['ב,ג', 'אחוז גידול מתוך מדידה, והשוואה אחרי כמה ימים', 'growth/01-models/05-two-measurements', 'growth/01-models/02-percent-to-factor'],
      ['ד', 'הזמן שבו הכמויות שוות', 'growth/01-models/06-compare', 'growth/01-models/03-time'],
      ['ה', 'המשך בירידה באותו אחוז', 'growth/01-models/02-percent-to-factor', 'growth/01-models/03-time'],
    ] },
  ]),
  ...paper('571', 2025, 6, '571', 'פתרון-בגרות-571-2025', [
    { n: 2, page: 5, topic: 'sequences', level: 3, asks: 'מנה בשתי אפשרויות, וסדרות של הופכי מכפלת שכנים עם פרמטר', parts: [
      ['א', 'איבר מתוך שתי משוואות, עם שתי מנות אפשריות', 'sequences/01-basics/04-system', 'sequences/01-basics/05-middle-term'],
      ['ב', 'הוכחה שההופכי של מכפלת שכנים הוא סדרה הנדסית', 'sequences/01-basics/06-prove-geometric', 'sequences/04-recursion-and-subsequences/02-derived-sequences'],
      ['ג', 'מנה של תת־סדרה, וערכי פרמטר שעבורם היא עולה', 'sequences/04-recursion-and-subsequences/01-even-odd', 'sequences/01-basics/01-find-ratio'],
      ['ד', 'פרמטר מתוך יחס בין שני סכומים אינסופיים', 'sequences/03-infinite-sum/03-find-ratio'],
    ] },
  ]),
  ...paper('482', 2025, 6, '482', 'פתרון-בגרות-482-2025', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'תיבה שבסיסה ריבוע, זווית אלכסון התיבה ויחס שטחים', parts: [
      ['א', 'גובה מתוך הזווית בין אלכסון התיבה לבסיס', 'space/01-angles-in-solids/01-line-and-base', 'space/02-areas-and-volumes/01-prism'],
      ['ב', 'שטח פנים', 'space/02-areas-and-volumes/01-prism'],
      ['ג,ד', 'יחס שטחים של שני חתכים, וזווית בין ישר לבסיס', 'space/01-angles-in-solids/01-line-and-base', 'space/01-angles-in-solids/06-exam-angles'],
    ] },
  ]),
  ...paper('472', 2025, 6, '472', 'פתרון-בגרות-472-2025', [
    { n: 1, page: 2, topic: 'sequences', level: 2, outside: true, asks: 'סדרה חשבונית שנותנת נתונים על סדרה הנדסית אינסופית', parts: [
      ['א', 'סדרה חשבונית (לא נלמד באתר)'],
      ['ב', 'מנה בשתי אפשרויות מתוך שני איברים', 'sequences/01-basics/03-two-terms'],
      ['ג', 'סכום המקומות הזוגיים בסדרה אינסופית עם מנה שלילית', 'sequences/04-recursion-and-subsequences/01-even-odd', 'sequences/03-infinite-sum/02-formula'],
    ] },
    { n: 3, page: 3, topic: 'growth', level: 2, asks: 'שתי משתלות: גידול, השוואה ואחר כך מכירה', parts: [
      ['א', 'השוואת כמויות התחלתיות לפי קצב הגידול', 'growth/01-models/06-compare'],
      ['ב', 'כמות התחלתית מתוך יחס אחרי זמן נתון', 'growth/01-models/01-model', 'growth/01-models/02-percent-to-factor'],
      ['ג', 'אחוז ירידה מתוך מדידה', 'growth/01-models/05-two-measurements'],
      ['ד', 'הזמן שבו הכמויות שוות', 'growth/01-models/06-compare', 'growth/01-models/03-time'],
    ] },
  ]),
  ...paper('571', 2025, 1, '571', 'פתרון-בגרות-חורף-571-2025', [
    { n: 2, page: 4, topic: 'sequences', level: 3, asks: 'סכום האיברים האחרונים מול הראשונים, תחום התכנסות עם פרמטר ומחיקת כל איבר שלישי', parts: [
      ['א', 'מנה מתוך יחס בין שני סכומים בני אותו מספר איברים', 'sequences/02-finite-sum/04-ratio-from-sums', 'sequences/02-finite-sum/03-partial-sum'],
      ['ב', 'הוכחה שחזקה חלקי איבר של סדרה היא סדרה הנדסית', 'sequences/01-basics/06-prove-geometric', 'sequences/04-recursion-and-subsequences/02-derived-sequences'],
      ['ג', 'תחום הפרמטר שבו הסדרה מתכנסת', 'sequences/03-infinite-sum/05-parameter', 'sequences/03-infinite-sum/01-convergence'],
      ['ד', 'פרמטר ואיבר ראשון מתוך מנה וסכום', 'sequences/03-infinite-sum/03-find-ratio'],
      ['ה', 'סכום האיברים שנשארו אחרי שמחקו כל איבר שלישי', 'sequences/04-recursion-and-subsequences/01-even-odd', 'sequences/03-infinite-sum/04-tail'],
    ] },
  ]),
  ...paper('482', 2025, 1, '482', 'פתרון-בגרות-חורף-482-2025', [
    { n: 2, page: 2, topic: 'space', level: 3, asks: 'פירמידה ישרה שבסיסה מלבן, חוצה זווית ונפחים', parts: [
      ['א', 'זווית בין מקצוע צדדי לבסיס מתוך יחס אורכים', 'space/01-angles-in-solids/01-line-and-base', 'space/02-areas-and-volumes/05-letters-and-angles'],
      ['ב', 'גובה מתוך שטח משולש, ונפח', 'space/02-areas-and-volumes/02-pyramid', 'space/02-areas-and-volumes/04-from-angle-to-volume'],
      ['ג', 'קטע על הגובה בעזרת חוצה זווית', 'space/01-angles-in-solids/06-exam-angles'],
      ['ד', 'יחס נפחים של שתי פירמידות עם בסיס אחר וגובה אחר', 'space/02-areas-and-volumes/02-pyramid', 'space/02-areas-and-volumes/08-exam-volumes'],
    ] },
  ]),
  ...paper('472', 2025, 1, '472', 'פתרון-בגרות-חורף-472-2025', [
    { n: 1, page: 2, topic: 'sequences', level: 2, outside: true, asks: 'סדרה הנדסית בת עשרה איברים, וסדרה חשבונית שקשורה אליה בסכום', parts: [
      ['א', 'מנה מתוך יחס בין שני איברים, בשתי אפשרויות', 'sequences/01-basics/03-two-terms'],
      ['ב', 'איבר ראשון מתוך סכום שני האיברים האמצעיים', 'sequences/01-basics/04-system'],
      ['ג', 'סכום של עשרה איברים', 'sequences/02-finite-sum/01-formula'],
      ['ד', 'הפרש של סדרה חשבונית (לא נלמד באתר)'],
    ] },
    { n: 3, page: 3, topic: 'growth', level: 2, asks: 'שני גופים שנפחם קטן באחוז קבוע, ואחר כך ניפוח', parts: [
      ['א', 'מי גדול יותר לפני ואחרי רגע השוויון', 'growth/01-models/06-compare'],
      ['ב', 'אחוז ירידה מתוך שוויון בזמן נתון', 'growth/01-models/05-two-measurements', 'growth/01-models/06-compare'],
      ['ג', 'הזמן שבו היחס בין הכמויות נתון', 'growth/01-models/06-compare', 'growth/01-models/03-time'],
      ['ד', 'הזמן עד לגדילה פי מספר נתון', 'growth/01-models/03-time'],
    ] },
  ]),
  ...paper('571', 2024, 8, '571', 'פתרון-בגרות-קיץ-ב-571-2024', [
    { n: 2, page: 4, topic: 'sequences', level: 3, asks: 'סדרה עם מספר אי־זוגי של איברים, וסדרה של הופכי ריבוע של סכום שכנים', parts: [
      ['א', 'מנה מתוך שני סכומים חלקיים, ואז מספר האיברים', 'sequences/02-finite-sum/04-ratio-from-sums', 'sequences/02-finite-sum/02-number-of-terms', 'sequences/02-finite-sum/03-partial-sum'],
      ['ב', 'הוכחה שההופכי של ריבוע סכום שכנים הוא סדרה הנדסית', 'sequences/01-basics/06-prove-geometric', 'sequences/04-recursion-and-subsequences/02-derived-sequences'],
      ['ג', 'איבר ראשון מתוך סכומי המקומות הזוגיים והאי־זוגיים אחרי הכפלה', 'sequences/04-recursion-and-subsequences/01-even-odd', 'sequences/03-infinite-sum/02-formula'],
    ] },
  ]),
  ...paper('482', 2024, 8, '482', 'פתרון-בגרות-קיץ-ב-482-2024', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'תיבה שבסיסה ריבוע וגובהה שווה לאלכסון הבסיס', parts: [
      ['א', 'זווית בין ישר לבסיס בלי מידות', 'space/01-angles-in-solids/01-line-and-base', 'space/02-areas-and-volumes/05-letters-and-angles'],
      ['ב', 'שטח משולש ושטח מעטפת מתוך אורך קטע', 'space/02-areas-and-volumes/01-prism'],
      ['ג', 'זווית בין ישר מאמצע מקצוע לבסיס', 'space/01-angles-in-solids/01-line-and-base'],
    ] },
  ]),
  ...paper('472', 2024, 8, '472', 'פתרון-בגרות-קיץ-ב-472-2024', [
    { n: 3, page: 3, topic: 'growth', level: 1, asks: 'כמות שקטנה כל חודש באחוז קבוע ואחר כך גדלה', parts: [
      ['א', 'אחוז ירידה מתוך מדידה אחת', 'growth/01-models/05-two-measurements'],
      ['ב', 'אחוז הירידה המצטבר אחרי כמה חודשים', 'growth/01-models/02-percent-to-factor'],
      ['ג', 'הזמן עד לירידה באחוז נתון', 'growth/01-models/03-time'],
      ['ד', 'שני תהליכים בזה אחר זה', 'growth/01-models/01-model', 'growth/01-models/02-percent-to-factor'],
    ] },
  ]),
  ...paper('571', 2024, 6, '571', 'פתרון-בגרות-571-2024', [
    { n: 2, page: 4, topic: 'sequences', level: 3, asks: 'מנה שלילית, סדרה של מכפלות איברים ומספר האיברים בסכום', parts: [
      ['א', 'הוכחה שמכפלת איברים במרחק 2 היא סדרה הנדסית', 'sequences/01-basics/06-prove-geometric', 'sequences/04-recursion-and-subsequences/02-derived-sequences'],
      ['ב', 'עלייה וירידה של סדרה עם מנה שלילית ושל המקומות הזוגיים', 'sequences/01-basics/01-find-ratio', 'sequences/04-recursion-and-subsequences/01-even-odd'],
      ['ג', 'מנה מתוך סכום אינסופי', 'sequences/03-infinite-sum/03-find-ratio'],
      ['ד', 'מספר איברים מתוך סכום שמתחיל באיבר השלישי', 'sequences/02-finite-sum/02-number-of-terms', 'sequences/02-finite-sum/03-partial-sum'],
    ] },
  ]),
  ...paper('482', 2024, 6, '482', 'פתרון-בגרות-482-2024', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'תיבה, ופירמידה ישרה שקודקודה על הקטע בין מרכזי הבסיסים', parts: [
      ['א,ב', 'גובה התיבה מתוך זווית, ושטח פנים', 'space/01-angles-in-solids/01-line-and-base', 'space/02-areas-and-volumes/01-prism'],
      ['ג', 'זווית בין מקצוע צדדי של הפירמידה לבסיס', 'space/01-angles-in-solids/01-line-and-base'],
      ['ד', 'נפח הפירמידה', 'space/02-areas-and-volumes/02-pyramid', 'space/02-areas-and-volumes/04-from-angle-to-volume'],
    ] },
  ]),
  ...paper('472', 2024, 6, '472', 'פתרון-בגרות-472-2024', [
    { n: 3, page: 3, topic: 'growth', level: 2, asks: 'מחירי שתי דירות שעולים בקצב שונה, ואחר כך ירידה', parts: [
      ['א', 'השוואת מקדמי גידול לפי נקודת שוויון', 'growth/01-models/06-compare'],
      ['ב', 'ערך עתידי, ואחוז גידול מתוך שתי מדידות', 'growth/01-models/02-percent-to-factor', 'growth/01-models/05-two-measurements'],
      ['ג', 'הזמן עד שהמחיר יורד מתחת לערך ההתחלתי', 'growth/01-models/03-time'],
    ] },
  ]),
  ...paper('482', 2024, 1, '482', 'פתרון-בגרות-חורף-482-2024', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'פירמידה ישרה שבסיסה מלבן, ופירמידה עם קודקוד באמצע הגובה', parts: [
      ['א', 'גובה הפירמידה מתוך גובה הפאה', 'space/02-areas-and-volumes/02-pyramid'],
      ['ב', 'זווית בין ישר לבסיס', 'space/01-angles-in-solids/01-line-and-base'],
      ['ג', 'צלע הבסיס מתוך זווית המקצוע הצדדי, ונפח', 'space/02-areas-and-volumes/04-from-angle-to-volume', 'space/01-angles-in-solids/01-line-and-base'],
      ['ד', 'קובייה בעלת אותו נפח', 'space/02-areas-and-volumes/01-prism'],
    ] },
  ]),
  ...paper('472', 2024, 1, '472', 'פתרון-בגרות-חורף-472-2024', [
    { n: 1, page: 2, topic: 'sequences', level: 1, outside: true, asks: 'ייצור בסדרה חשבונית ומכירה בסדרה הנדסית', parts: [
      ['א', 'סדרה חשבונית (לא נלמד באתר)'],
      ['ב', 'איבר ראשון מתוך שני איברים נתונים', 'sequences/01-basics/03-two-terms'],
      ['ג', 'מספר האיברים מתוך מקום האיבר האמצעי', 'sequences/01-basics/02-general-term'],
      ['ד', 'סכום הסדרה והשוואה לכמות', 'sequences/02-finite-sum/01-formula'],
    ] },
    { n: 3, page: 3, topic: 'growth', level: 2, asks: 'משקל שני קרחונים לפי נוסחאות וגרפים', parts: [
      ['א,ב', 'התאמת גרף ונוסחה לפי קצב הירידה', 'growth/01-models/06-compare', 'growth/01-models/01-model'],
      ['ג,ד', 'השוואת כמויות בזמן נתון, והזמן שבו הן שוות', 'growth/01-models/06-compare', 'growth/01-models/03-time'],
      ['ה', 'אחוז גידול מתוך יחס אחרי עשר שנים', 'growth/01-models/05-two-measurements'],
    ] },
  ]),
  ...paper('482', 2023, 8, '482', 'פתרון-בגרות-ב-482-2023', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'תיבה שבסיסה ריבוע, ופירמידה שקודקודה בנקודת מפגש האלכסונים', parts: [
      ['א', 'זווית אלכסון התיבה עם הבסיס מתוך יחס אורכים', 'space/01-angles-in-solids/01-line-and-base', 'space/02-areas-and-volumes/05-letters-and-angles'],
      ['ב', 'צלע ואלכסון מתוך שטח חתך אלכסוני', 'space/02-areas-and-volumes/01-prism'],
      ['ג', 'שטח מעטפת של פירמידה ישרה', 'space/02-areas-and-volumes/02-pyramid'],
    ] },
  ]),
  ...paper('571', 2023, 6, '571', 'פתרון-בגרות-571-2023', [
    { n: 2, page: 4, topic: 'sequences', level: 3, outside: true, asks: 'מנה של שתי סדרות אינסופיות, וקשר בין סכום המנות למנת הסכומים', parts: [
      ['א,ב', 'מנה של סדרת המנות וקביעת סימנים', 'sequences/04-recursion-and-subsequences/02-derived-sequences', 'sequences/01-basics/01-find-ratio'],
      ['ג', 'שלושה איברים של סדרה חשבונית (לא נלמד באתר)'],
      ['ד', 'מנה מתוך משוואה בין סכומים אינסופיים', 'sequences/03-infinite-sum/03-find-ratio', 'sequences/03-infinite-sum/02-formula'],
    ] },
  ]),
  ...paper('482', 2023, 6, '482', 'פתרון-בגרות-482-2023', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'פירמידה משולשת ישרה שבסיסה משולש שווה צלעות', parts: [
      ['א', 'צלע הבסיס ומקצוע צדדי בעזרת גובה בתוך פאה', 'space/02-areas-and-volumes/02-pyramid', 'space/02-areas-and-volumes/03-trig-in-the-base'],
      ['ב', 'זווית בין מקצוע צדדי לבסיס', 'space/01-angles-in-solids/01-line-and-base', 'space/01-angles-in-solids/05-foot-of-height'],
      ['ג,ד', 'גובה ונפח', 'space/01-angles-in-solids/05-foot-of-height', 'space/02-areas-and-volumes/04-from-angle-to-volume'],
    ] },
  ]),
  ...paper('571', 2023, 1, '571', 'פתרון-בגרות-חורף-571-2023', [
    { n: 2, page: 4, topic: 'sequences', level: 3, asks: 'סדרה כפול חזקות של המנה שלה: התכנסות, יחס סכומים ומספר איברים', parts: [
      ['א', 'הוכחה שסדרת המכפלות היא הנדסית', 'sequences/01-basics/06-prove-geometric', 'sequences/04-recursion-and-subsequences/02-derived-sequences'],
      ['ב', 'האם התכנסות וירידה עוברות מסדרה אחת לאחרת', 'sequences/03-infinite-sum/01-convergence', 'sequences/01-basics/01-find-ratio'],
      ['ג', 'מנה מתוך יחס בין שני סכומים אינסופיים', 'sequences/03-infinite-sum/03-find-ratio'],
      ['ד', 'מספר איברים מתוך סכום של מנות מתאימות', 'sequences/02-finite-sum/02-number-of-terms', 'sequences/02-finite-sum/01-formula'],
    ] },
  ]),
  ...paper('482', 2023, 1, '482', 'פתרון-בגרות-חורף-482-2023', [
    { n: 2, page: 3, topic: 'space', level: 2, asks: 'תיבה שמידותיה נתונות באות אחת, ופירמידות מנקודת מפגש האלכסונים', parts: [
      ['א,ב', 'אלכסון הבסיס באות אחת, וזווית אלכסון התיבה עם הבסיס', 'space/02-areas-and-volumes/05-letters-and-angles', 'space/01-angles-in-solids/01-line-and-base'],
      ['ג', 'ערך האות מתוך שטח המעטפת', 'space/02-areas-and-volumes/01-prism', 'space/02-areas-and-volumes/05-letters-and-angles'],
      ['ד', 'נפח פירמידה בתוך התיבה', 'space/02-areas-and-volumes/02-pyramid'],
      ['ה', 'השוואת נפחים, וזווית בין ישר לפאה צדדית', 'space/02-areas-and-volumes/08-exam-volumes', 'space/01-angles-in-solids/02-line-and-side-face'],
    ] },
  ]),
  ...paper('571', 2022, 8, '571', 'פתרון-בגרות-יולי-571-2022', [
    { n: 2, page: 4, topic: 'sequences', level: 3, asks: 'מכפלת איברים אמצעיים, סדרת הופכיים וסימנים מתחלפים', parts: [
      ['א', 'הוכחת קשר בין מכפלות של איברים', 'sequences/01-basics/02-general-term', 'sequences/01-basics/05-middle-term'],
      ['ב', 'מנה מתוך מכפלת שני האיברים האמצעיים ואיבר נתון, בשתי אפשרויות', 'sequences/01-basics/03-two-terms', 'sequences/01-basics/04-system'],
      ['ג', 'עלייה או ירידה, ומספר האיברים', 'sequences/01-basics/01-find-ratio', 'sequences/01-basics/02-general-term'],
      ['ד,ה', 'סדרת ההופכיים, וסכומה אחרי החלפת סימנים', 'sequences/04-recursion-and-subsequences/02-derived-sequences', 'sequences/03-infinite-sum/02-formula'],
    ] },
  ]),
  ...paper('482', 2022, 8, '482', 'פתרון-בגרות-קיץ-ב-482-2022', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'פירמידה ישרה שבסיסה מלבן, ואנך לאלכסון מאמצע מקצוע', parts: [
      ['א', 'גובה מתוך נפח', 'space/02-areas-and-volumes/02-pyramid'],
      ['ב,ג', 'זווית ואורך של מקצוע צדדי', 'space/01-angles-in-solids/01-line-and-base'],
      ['ד', 'אורך אנך לבסיס, וזווית של ישר נוסף עם הבסיס', 'space/01-angles-in-solids/01-line-and-base', 'space/01-angles-in-solids/06-exam-angles'],
    ] },
  ]),
  ...paper('571', 2022, 6, '581', 'פתרון-בגרות-571-2022', [
    { n: 2, page: 4, topic: 'sequences', level: 3, asks: 'הכנסת איבר בין כל שני איברים, תת־סדרות ויחס בין איבר לזנב', parts: [
      ['א', 'מנה חדשה אחרי הכנסת איבר, והסבר להתכנסות', 'sequences/01-basics/05-middle-term', 'sequences/03-infinite-sum/01-convergence'],
      ['ב', 'מנה מתוך יחס בין שני סכומים אינסופיים', 'sequences/03-infinite-sum/03-find-ratio'],
      ['ג', 'סכום של כל איבר חמישי מתוך סכום המקומות הזוגיים', 'sequences/04-recursion-and-subsequences/01-even-odd'],
      ['ד,ה', 'יחס בין איבר לסכום כל האיברים שאחריו, והוכחה שהוא קבוע', 'sequences/03-infinite-sum/04-tail'],
    ] },
  ]),
  ...paper('482', 2022, 6, '482', 'פתרון-בגרות-482-2022', [
    { n: 1, page: 2, topic: 'sequences', level: 2, outside: true, asks: 'סדרה הנדסית עם פרמטר וסכום אינסופי, ואחריה סדרה חשבונית', parts: [
      ['א', 'מנה בשתי אפשרויות מתוך שני איברים עם פרמטר', 'sequences/01-basics/03-two-terms'],
      ['ב', 'איבר ראשון ופרמטר מתוך סכום אינסופי', 'sequences/03-infinite-sum/03-find-ratio'],
      ['ג', 'סדרה חשבונית (לא נלמד באתר)'],
    ] },
    { n: 2, page: 2, topic: 'space', level: 3, asks: 'פירמידה ישרה שבסיסה מלבן: הכול בעזרת אות אחת', parts: [
      ['א', 'צלע הבסיס מתוך הזווית בין האלכסונים', 'space/02-areas-and-volumes/03-trig-in-the-base', 'space/02-areas-and-volumes/05-letters-and-angles'],
      ['ב,ג', 'זווית בין מקצוע צדדי לבסיס, וזווית הראש של חתך אלכסוני', 'space/01-angles-in-solids/01-line-and-base', 'space/02-areas-and-volumes/05-letters-and-angles'],
      ['ד', 'ערך האות מתוך שטח משולש', 'space/02-areas-and-volumes/05-letters-and-angles'],
      ['ה', 'נפח של פירמידה שקודקודה באמצע הגובה', 'space/02-areas-and-volumes/02-pyramid', 'space/02-areas-and-volumes/04-from-angle-to-volume'],
    ] },
  ]),
  ...paper('482', 2022, 1, '482', 'פתרון-בגרות-ינואר-482-2022', [
    { n: 2, page: 2, topic: 'space', level: 2, asks: 'תיבה שבסיסה מלבן: אלכסון פאה, וזווית מאמצע הפאה', parts: [
      ['א', 'גובה מתוך אלכסון פאה וזווית עם הבסיס', 'space/01-angles-in-solids/01-line-and-base'],
      ['ב', 'צלעות הבסיס מתוך הנפח', 'space/02-areas-and-volumes/01-prism'],
      ['ג', 'אורך קטע בבסיס, וזווית בין ישר לבסיס', 'space/01-angles-in-solids/01-line-and-base'],
    ] },
  ]),
  ...paper('472', 2022, 1, null, 'פתרון-בגרות-ינואר-472-2022', [
    { n: 3, page: 4, topic: 'growth', level: 2, asks: 'מספר חולים שעולה עד לחיסון ואחר כך יורד', parts: [
      ['א', 'מקדם גידול משתי מדידות', 'growth/01-models/05-two-measurements'],
      ['ב', 'אחוז ירידה מתוך מדידה באחוזים', 'growth/01-models/05-two-measurements', 'growth/01-models/02-percent-to-factor'],
      ['ג', 'זמן כולל של שני תהליכים, והערך אילו הגידול נמשך', 'growth/01-models/03-time', 'growth/01-models/01-model'],
    ] },
  ]),
  ...paper('581', 2021, 8, '581', 'פתרון-בגרות-יולי-581-2021', [
    { n: 2, page: 3, topic: 'sequences', level: 3, outside: true, asks: 'סכומים של כל איבר שני ושל כל איבר רביעי, וסדרת הופכיים עם סימנים מתחלפים', parts: [
      ['א', 'סכומים של תת־סדרות בעזרת האיבר הראשון והמנה', 'sequences/04-recursion-and-subsequences/01-even-odd', 'sequences/02-finite-sum/01-formula'],
      ['ב', 'מנה מתוך יחס בין שני הסכומים', 'sequences/02-finite-sum/04-ratio-from-sums', 'sequences/04-recursion-and-subsequences/01-even-odd'],
      ['ג,ד', 'סדרה נגזרת, וסכום ההופכיים עם סימנים מתחלפים', 'sequences/04-recursion-and-subsequences/02-derived-sequences', 'sequences/03-infinite-sum/02-formula'],
      ['ה', 'שלושה איברים: הנדסית או חשבונית (חשבונית לא נלמדת באתר)', 'sequences/01-basics/05-middle-term'],
    ] },
  ]),
  ...paper('581', 2021, 6, '581', 'פתרון-בגרות-581-2021', [
    { n: 2, page: 3, topic: 'sequences', level: 2, outside: true, asks: 'איבר כללי מתוך נוסחת סכום, ושתי סדרות הנדסיות', parts: [
      ['א', 'איבר כללי מתוך נוסחת סכום $S_n$ של סדרה חשבונית', 'sequences/02-finite-sum/05-term-from-sum'],
      ['ב', 'הסבר להתכנסות לפי המנה', 'sequences/03-infinite-sum/01-convergence'],
      ['ג', 'מספר איברים מתוך יחס בין סכום סופי לסכום אינסופי', 'sequences/02-finite-sum/02-number-of-terms', 'sequences/03-infinite-sum/02-formula'],
      ['ד', 'עלייה או ירידה', 'sequences/01-basics/01-find-ratio'],
    ] },
  ]),
  ...paper('581', 2021, 1, '581', 'פתרון-בגרות-חורף-581-2021', [
    { n: 2, page: 3, topic: 'sequences', level: 3, asks: 'מנה של איבר מרוחק בסדרה אחת ואיבר בסדרה אחרת', parts: [
      ['א,ב', 'סימן האיברים והוכחה שהסדרה החדשה הנדסית', 'sequences/01-basics/06-prove-geometric', 'sequences/04-recursion-and-subsequences/02-derived-sequences'],
      ['ג', 'תחום המנה, ושתי מנות מתוך סכום אינסופי ויחס איברים', 'sequences/03-infinite-sum/01-convergence', 'sequences/03-infinite-sum/03-find-ratio'],
    ] },
  ]),
  ...paper('581', 2020, 8, '581', 'פתרון-בגרות-ב-581-2020', [
    { n: 2, page: 3, topic: 'sequences', level: 2, asks: 'סדרה שנתונה בנוסחת הסכום שלה', parts: [
      ['א', 'איבר ראשון, איבר כללי והוכחה שהסדרה הנדסית מתוך $S_n$', 'sequences/02-finite-sum/05-term-from-sum', 'sequences/01-basics/06-prove-geometric'],
      ['ב', 'סדרת הפרשי הסכומים, והשוואת סכומים של $k$ איברים', 'sequences/02-finite-sum/05-term-from-sum', 'sequences/02-finite-sum/01-formula'],
    ] },
  ]),
  ...paper('581', 2020, 6, '581', 'פתרון-בגרות-581-2020', [
    { n: 2, page: 3, topic: 'sequences', level: 3, asks: 'סכום ההתחלה מול סכום ההמשך, וסכומי שלושה איברים סמוכים', parts: [
      ['א', 'סכום מהאיבר החמישי, ומנה מתוך יחס סכומים', 'sequences/02-finite-sum/03-partial-sum', 'sequences/02-finite-sum/04-ratio-from-sums'],
      ['ב', 'הוכחה שסכומי שלשות הם סדרה הנדסית, והתחלקות ב־7', 'sequences/01-basics/06-prove-geometric', 'sequences/04-recursion-and-subsequences/02-derived-sequences'],
      ['ג', 'איבר ראשון מתוך סכום אינסופי של הופכיים', 'sequences/04-recursion-and-subsequences/02-derived-sequences', 'sequences/03-infinite-sum/03-find-ratio'],
    ] },
  ]),
  ...paper('581', 2019, 6, '581', 'פתרון-הבגרות-במתמטיקה-קיץ-2019-שאלון-581', [
    { n: 2, page: 3, topic: 'sequences', level: 3, asks: 'מכפלת איברים סימטריים, ומכפלה של $k$ איברים ראשונים', parts: [
      ['א', 'איבר אמצעי מתוך מכפלת שני איברים במרחק שווה ממנו', 'sequences/01-basics/05-middle-term'],
      ['ב', 'הבעת איברים בעזרת המנה, וחיפוש איבר ששווה להופכי של איבר אחר', 'sequences/01-basics/02-general-term'],
      ['ג', 'מכפלת האיברים הראשונים שווה 1', 'sequences/01-basics/02-general-term', 'sequences/01-basics/07-combined'],
    ] },
  ]),
];

/** Newest first, and questions with an arithmetic part after the others. */
const sorted = (list: OtherQuestion[]) => [...list.filter((q) => !q.outside), ...list.filter((q) => q.outside)];
export const othersForUnit = (unit: string) => {
  const direct = sorted(OTHER_QUESTIONS.filter((q) => q.parts.some((p) => p.units.includes(unit))));
  if (direct.length > 1 || !/combined|exam-|bagrut/.test(unit)) return direct;
  const lesson = unit.slice(0, unit.lastIndexOf('/') + 1);
  const whole = OTHER_QUESTIONS.filter((q) => !direct.includes(q) && new Set(q.parts.flatMap((p) => p.units).filter((u) => u.startsWith(lesson))).size > 1);
  return [...direct, ...sorted(whole)];
};
export const othersForLesson = (lesson: string) => sorted(OTHER_QUESTIONS.filter((q) => q.parts.some((p) => p.units.some((u) => u.startsWith(`${lesson}/`)))));
export const othersForTopic = (topic: string) => sorted(OTHER_QUESTIONS.filter((q) => q.topic === topic));
