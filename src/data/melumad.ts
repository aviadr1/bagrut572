/** Deep links to pages on other sites, by exam sitting and by lesson. Links and our own descriptions only.
 * Each Melumad page was opened in December 2026; the counts are the "חינם", "חינם לחברים" and "לרכישה" labels on it.
 * Check every address with: node scripts/verify/exam-questions.mjs */
const M = (path: string) => `https://www.melumad.co.il/${path}/`;
const HB = 'פתרון-הבגרות-במתמטיקה';

/** Melumad: page with the paper and a worked solution of all five questions. Open to all, no registration. Key: exam-year-folder. */
export const MELUMAD_SITTINGS: Record<string, string> = Object.fromEntries(Object.entries({
  '572-2026-8': 'פתרון-בגרות-572-ב-2026', '572-2026-6': 'פתרון-בגרות-572-2026', '572-2026-1': 'פתרון-בגרות-חורף-572-2026',
  '572-2025-8': 'פתרון-בגרות-572-ב-2025', '572-2025-6': 'פתרון-בגרות-572-2025', '572-2025-1': 'פתרון-בגרות-חורף-572-2025',
  '572-2024-8': 'פתרון-בגרות-קיץ-ב-572-2024', '572-2024-6': 'פתרון-בגרות-572-2024', '572-2024-1': 'פתרון-בגרות-חורף-572-2024',
  '572-2023-8': 'פתרון-בגרות-יולי-572-2023', '572-2023-6': 'פתרון-בגרות-572-2023', '572-2023-1': 'פתרון-בגרות-חורף-572-2023',
  '582-2022-8': 'פתרון-בגרות-קיץ-ב-582-2022', '582-2022-6': 'פתרון-בגרות-582-2022', '582-2022-2': 'פתרון-בגרות-פברואר-582-2022', '582-2022-1': 'פתרון-בגרות-ינואר-582-2022',
  '582-2021-9': 'פתרון-בגרות-יוני-582-2021', '582-2021-8': 'פתרון-בגרות-יולי-582-2021', '582-2021-6': 'פתרון-בגרות-582-2021',
  '582-2021-3': 'פתרון-בגרות-חורף-אפריל-582-2021', '582-2021-2': 'פתרון-בגרות-חורף-מרץ-582-2021', '582-2021-1': 'פתרון-בגרות-חורף-582-2021',
  '582-2020-8': 'פתרון-בגרות-ב-582-2020', '582-2020-6': 'פתרון-בגרות-582-2020', '582-2020-1': `${HB}-חורף-2020-שאלון-582`,
  '582-2019-8': `${HB}-קיץ-2019-ב-שאלון-582`, '582-2019-6': `${HB}-קיץ-2019-שאלון-582`, '582-2019-1': `${HB}-חורף-2019-שאלון-807`,
  '582-2018-8': `${HB}-קיץ-2018-מועד-ב-שאלון-582`, '582-2018-6': `${HB}-קיץ-2018-שאלון-582`, '582-2018-1': `${HB}-חורף-2018-שאלון-807`,
  '582-2017-8': `${HB}-קיץ-2017-מועד-ב-שאלון-807`, '582-2017-6': `${HB}-קיץ-2017-שאלון-807`, '582-2017-1': `${HB}-חורף-2017-שאלון-807`,
}).map(([k, path]) => [k, M(path)]));

/** GuyAI: written solution with an anchor per question (#q1 to #q5). Open to all. 2022 is listed there as 572, with the same questions as 582. */
const G = (page: string) => `https://www.guyai.co.il/bagrut/math/572/${page}`;
const SEASONS = [['8', 'summer', '-b'], ['6', 'summer', '-a'], ['1', 'winter', '']];
export const GUYAI_SITTINGS: Record<string, string> = {
  ...Object.fromEntries([2026, 2025, 2024, 2023, 2022].flatMap((y) => SEASONS.map(([f, s, end]) => [`${y > 2022 ? 572 : 582}-${y}-${f}`, G(`${s}-${y}${end}`)]))),
  '582-2022-2': G('winter-2022-nivtzarim'),
};

export interface SiteLink {
  title: string; url: string; source: string;
  /** Counts of items by access, a plain state, or 'unknown' when it could not be checked. */
  access: [free: number, members: number, paid: number] | 'free' | 'register' | 'unknown';
}
const mel = (title: string, path: string, ...access: [number, number, number]): SiteLink => ({ title, url: M(path), source: 'מלומד', access });
/** Its files open only after a free registration, so their content was not checked. */
const mick = (title: string, slug: string): SiteLink => ({ title, url: `https://mickmath.co.il/topic/${slug}-5-units`, source: 'המרחב המתמטי', access: 'register' });
const guy = (title: string, id: string): SiteLink => ({ title, url: `https://www.guyai.co.il/math-summaries/${id.slice(0, 6)}/${id}`, source: 'GuyAI', access: 'free' });

export const LESSON_LINKS: Record<string, SiteLink[]> = {
  'sequences/01-basics': [mel('סדרה הנדסית: הסבר ותרגול', 'סדרה-הנדסית-סידרה', 12, 3, 50), guy('סיכום סדרה הנדסית', 'g11-5u-geom'), mick('האיבר הכללי', 'general-term-of-a-geometric-sequence')],
  'sequences/02-finite-sum': [mel('סדרה הנדסית: הסבר ותרגול', 'סדרה-הנדסית-סידרה', 12, 3, 50), guy('סיכום סדרה הנדסית', 'g11-5u-geom'), mick('סכום סדרה הנדסית', 'sum-of-a-geometric-sequence')],
  'sequences/03-infinite-sum': [mel('סדרה הנדסית אינסופית: תרגול', 'סדרה-הנדסית-אינסופית-תרגול', 3, 2, 18), guy('סיכום סדרה הנדסית אינסופית', 'g11-5u-geominf'), mick('סדרה הנדסית אינסופית', 'infinite-geometric-sequence')],
  'sequences/04-recursion-and-subsequences': [mel('סדרה הנדסית: הסבר ותרגול', 'סדרה-הנדסית-סידרה', 12, 3, 50), guy('סיכום סדרות וכלל נסיגה', 'g11-5u-seqintro')],

  'complex/01-algebraic-form': [mel('פעולות במרוכבים: שיעור בווידאו', 'מספרים-מרוכבים-מספר-מרוכב', 9, 3, 29), mel('פעולות במרוכבים: תרגול', 'מספרים-מרוכבים-תרגילים-פעולות', 3, 3, 31), guy('סיכום ההצגה האלגברית', 'g12-5u-cxalg'), mick('הגדרות ופעולות', 'complex-numbers-definitions-and-arithmetic-operations')],
  'complex/02-gauss-plane': [mel('מישור גאוס: שיעור בווידאו', 'מספרים-מרוכבים-מישור-גאוס', 4, 0, 74), mel('מישור גאוס: תרגול', 'מספרים-מרוכבים-מישור-גאוס-תרגילים', 5, 0, 150), guy('סיכום מישור גאוס', 'g12-5u-cxplane'), mick('מישור גאוס', 'gaussian-plane')],
  'complex/03-polar-form': [mel('פעולות במרוכבים: שיעור בווידאו', 'מספרים-מרוכבים-מספר-מרוכב', 9, 3, 29), guy('סיכום ההצגה הקוטבית', 'g12-5u-cxpolar'), mick('כפל וחילוק בהצגה קוטבית', 'multiplication-and-division-in-polar-form')],
  'complex/04-de-moivre': [mel('פעולות במרוכבים: תרגול', 'מספרים-מרוכבים-תרגילים-פעולות', 3, 3, 31), guy('סיכום ההצגה הקוטבית', 'g12-5u-cxpolar'), mick('חזקות לפי דה־מואבר', 'de-moivre-power-formula')],
  'complex/05-roots': [guy('סיכום שורשים', 'g12-5u-cxroots'), mick('הוצאת שורשים', 'de-moivre-root-extraction'), mick('מצולע חסום במעגל היחידה', 'polygon-inscribed-in-the-unit-circle')],
  'complex/06-equations': [mel('משוואות במרוכבים: שיעור בווידאו', 'מספרים-מרוכבים-הסבר-משוואות', 2, 1, 15), mel('משוואות במרוכבים: תרגול', 'מספרים-מרוכבים-משוואות-תרגילים', 3, 6, 38), mick('משוואות ריבועיות', 'quadratic-equations-in-complex-numbers')],
  'complex/07-loci': [mel('מישור גאוס: תרגול', 'מספרים-מרוכבים-מישור-גאוס-תרגילים', 5, 0, 150), guy('סיכום מישור גאוס', 'g12-5u-cxplane'), mick('מקומות גאומטריים', 'geometric-loci-in-complex-numbers')],

  ...Object.fromEntries(['01-spirals', '02-sums', '03-roots-as-sequence', '04-exam-strategy'].map((l) => [`complex-sequences/${l}`, [mel('מרוכבים וסדרות: שיעור', 'מספרים-מרוכבים-הסבר-סדרות', 1, 0, 3), mel('מרוכבים וסדרות: תרגול מבגרויות', 'מספר-מרוכב', 3, 1, 12), mick('סדרה הנדסית במרוכבים', 'geometric-sequence-in-complex-numbers')]])),

  'vectors/01-geometric-vectors': [mel('מציאת וקטור', 'מציאת-וקטור-גיאומטרי', 6, 0, 29), mel('יחסים, פרמטרים והוכחות', 'וקטור-גיאומטרי-יחסים', 8, 0, 34), mel('מסקנות מגופים', 'מסקנות-מגופים-במרחב', 7, 0, 24), guy('סיכום פעולות בווקטורים', 'g12-5u-vecbasic')],
  'vectors/02-dot-product': [mel('זוויות, אורכים ומכפלות', 'תרגול-וקטור-גיאומטרי', 16, 3, 41), mel('פעולות בווקטור אלגברי', 'וקטור-אלגברי', 4, 2, 40), guy('סיכום מכפלה סקלרית', 'g12-5u-dot'), mick('מכפלה סקלרית', 'dot-product-in-geometric-vectors')],
  'vectors/03-lines-and-planes': [mel('הצגות של ישר ומישור: שיעור בווידאו', 'שיעור-וקטור-אלגברי-הצגות', 5, 4, 40), mel('הצגות של ישר ומישור: תרגול', 'וקטור-תרגול-הצגות', 4, 0, 31), guy('סיכום ישרים במרחב', 'g12-5u-lines3d'), guy('סיכום מישורים', 'g12-5u-planes')],
  'vectors/04-relations-and-angles': [mel('מצבים הדדיים: שיעור בווידאו', 'וקטור-אלגברי-מצבים-הדדיים', 10, 0, 42), mel('מצבים הדדיים: תרגול', 'וקטור-תרגול-מצבים-הדדיים', 10, 0, 69), mel('זוויות', 'וקטור-זוויות-תרגול', 8, 1, 56), mick('זוויות', 'angles-in-algebraic-vectors')],
  'vectors/05-distances': [mel('מרחקים: שיעור בווידאו', 'שיעור-וקטור-מרחקים', 11, 0, 58), mel('מרחקים: תרגול', 'תרגול-וקטור-מרחקים', 14, 0, 64), mel('נפחים', 'תרגול-וקטור-נפחים', 9, 0, 42), guy('סיכום מרחקים', 'g12-5u-dist3d')],

  'space/01-angles-in-solids': [mel('טריגונומטריה במרחב: שיעור', 'טריגונומטריה-במרחב-5-יח', 9, 2, 41), mel('טריגונומטריה במרחב: תרגול', 'טריגונומטריה-במרחב-5', 14, 4, 96), guy('סיכום זוויות במרחב', 'g12-4u-space')],
  'space/02-areas-and-volumes': [mel('טריגונומטריה במרחב: תרגול', 'טריגונומטריה-במרחב-5', 14, 4, 96), guy('סיכום גופים', 'g12-5u-solids'), mick('נפח ושטח פנים', 'volume-lateral-area-and-surface-area')],

  'analytic/01-line-and-circle': [mel('משולשים ומרובעים', 'גיאומטריה-אנליטית', 23, 7, 97), mel('המעגל', 'גיאומטריה-אנליטית-מעגל', 13, 3, 104), guy('סיכום המעגל', 'g12-5u-ancircle'), mick('משיק למעגל', 'tangent-to-a-circle-in-analytic-geometry')],
  'analytic/02-parabola': [mel('הפרבולה', 'גיאומטריה-אנליטית-פרבולה', 14, 4, 59), guy('סיכום הפרבולה', 'g12-5u-parabola'), mick('משיק לפרבולה', 'tangent-to-a-parabola')],
  'analytic/03-ellipse': [mel('האליפסה', 'גיאומטריה-אנליטית-אליפסה', 11, 2, 34), guy('סיכום האליפסה', 'g12-5u-ellipse'), mick('האליפסה', 'ellipse-in-analytic-geometry')],
  'analytic/04-hyperbola': [mel('ההיפרבולה', 'היפרבולה-תרגול', 6, 0, 11), guy('סיכום ההיפרבולה', 'g12-5u-hyperbola'), mick('ההיפרבולה', 'hyperbola')],
  'analytic/05-loci': [mel('מקומות גאומטריים', 'גיאומטריה-אנליטית-מקומות-גיאומטריים', 10, 2, 35), guy('סיכום חתכי חרוט ומקומות גאומטריים', 'g12-5u-conics'), mick('מקומות גאומטריים עם פרבולה', 'geometric-loci-with-parabola')],

  'exp-log/01-exponential': [mel('משוואות מעריכיות: שיעור בווידאו', 'משוואות-מעריכיות', 9, 4, 32), mel('משוואות מעריכיות: תרגול', 'משוואה-מעריכית', 6, 2, 24), guy('סיכום הפונקציה המעריכית', 'g12-5u-expfn')],
  'exp-log/02-logarithmic': [mel('משוואות לוגריתמיות: שיעור בווידאו', 'לוגריתמים-משוואות', 14, 6, 53), mel('משוואות לוגריתמיות: תרגול', 'לוגריתמים-תרגילים', 20, 5, 74), guy('סיכום הפונקציה הלוגריתמית', 'g12-5u-logfn')],
  'exp-log/03-investigation': [mel('חקירת פונקציה: שיעור בווידאו', 'פונקציה-לוגריתמית-חקירה', 20, 6, 80), mel('חקירת פונקציה: תרגול מבגרויות', 'לוגריתמים-חקירת-פונקציה', 15, 6, 88)],
  'exp-log/04-integrals': [mel('שטחים', 'שטח-אינטגרל-ln-e', 14, 5, 74), guy('סיכום אינטגרלים של פונקציות מעריכיות', 'g12-5u-expint'), guy('סיכום אינטגרלים עם ln', 'g12-5u-logint')],
  'exp-log/05-derivative-graphs': [mick('אינטגרל וגרף הנגזרת', 'integrals-with-derivative-graphs'), mick('הקשר בין גרף הפונקציה לגרף הנגזרת', 'relationship-between-function-and-derivative-graphs')],
  'exp-log/06-optimization': [mel('בעיות קיצון: שיעור בווידאו', 'שיעור-קיצון', 3, 0, 14), mel('בעיות קיצון עם מעריכית ו־ln', 'בעיות-מינימום-מקסימום', 3, 1, 9)],
  'growth/01-models': [mel('גידול ודעיכה: שיעור ותרגול', 'בעיות-גידול-דעיכה', 6, 2, 33), guy('סיכום גידול ודעיכה', 'g12-4u-growth')],
};
