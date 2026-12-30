/** The structure of the site: five sections, each with one hub page. The header, breadcrumbs, hub lists and scripts/check-links.mjs all read it. */
export interface SitePage { href: string; name: string; text: string; /** only for courses with a bagrut exam */ national?: true }
export interface Section { id: 'learn' | 'ideas' | 'practice' | 'exam' | 'formulas'; href: string; label: string; /** its name in a course with tests at school */ classLabel?: string; /** the hub's list, besides its own main action */ pages: SitePage[] }
export const SECTIONS: Section[] = [
  { id: 'learn', href: '/topics/', label: 'נושאים', pages: [
    { href: '/map/', name: 'איך הנושאים קשורים', text: 'מפה אחת: על מה כל נושא נשען, ולאן הוא מוביל.', national: true },
    { href: '/ideas/', name: 'הרעיונות הגדולים', text: 'קריאה קצרה על כל שיעור: למה זה עובד, ואיפה זה קורה בעולם.' },
    { href: '/simulations/', name: 'סימולציות', text: 'מזיזים נקודות וגרפים, ורואים מה משתנה.' },
    { href: '/videos/', name: 'סרטונים', text: 'סרטוני הסבר נבחרים, לפי נושא.' },
  ] },
  // The essays are a section of their own, so that the reason for a lesson is one tap away on every page.
  { id: 'ideas', href: '/ideas/', label: 'רעיונות', pages: [] },
  { id: 'practice', href: '/practice/', label: 'לתרגל', pages: [
    { href: '/practice/?quick=1', name: 'שאלות קצרות', text: 'שאלה אחת בכל מסך, בלי שעון.' },
    { href: '/triage/', name: 'באיזו טכניקה פותרים?', text: 'קוראים שאלה ובוחרים רק את הצעד הראשון.' },
    { href: '/mistakes/', name: 'הטעויות שלי', text: 'תרגילים שטעיתם בהם, עד שהם יושבים.' },
  ] },
  { id: 'exam', href: '/exam/', label: 'בחינה', classLabel: 'מבחנים', pages: [
    { href: '/exam-map/', name: 'שאלות מבגרויות לפי טכניקה', text: 'מה נשאל בכל מועד מאז 2017, עם קישור לשאלה ולפתרון.', national: true },
    { href: '/resources/', name: 'שאלונים קודמים', text: 'השאלונים הרשמיים עם פתרונות, וגם מתכונות ודפי עבודה מאתרים אחרים.', national: true },
    { href: '/plan/', name: 'תוכנית לימוד', text: 'מה ללמוד בכל יום, לפי התאריך והנושאים שבחרתם.', national: true },
    { href: '/exam/#dates', name: 'מועדים, מבנה וחומר', text: 'מתי הבחינה, איך היא בנויה, ומה ירד השנה.', national: true },
  ] },
  { id: 'formulas', href: '/formulas/', label: 'נוסחאות', pages: [
    { href: '/formulas/#why', name: 'למה הנוסחאות נכונות', text: 'מאיפה באה כל נוסחה, ואיך לשחזר אותה בבחינה.' },
    { href: '/cheatsheets/', name: 'דפי סיכום להדפסה', text: 'עמוד אחד לכל נושא: נוסחאות, בחירת כלי וטעויות נפוצות.' },
  ] },
];
const OWNS: Record<Section['id'], RegExp> = {
  learn: /^\/(topics|year|lessons|map|simulations|videos)\//,
  ideas: /^\/ideas\//,
  practice: /^\/(practice|triage|mistakes)\//,
  exam: /^\/(exam|exam-map|bagrut|resources|plan)\//,
  formulas: /^\/(formulas|cheatsheets)\//,
};
/** The section a page belongs to; none for the home page and 404. */
export const sectionOf = (path: string) => SECTIONS.find((s) => OWNS[s.id].test(path));
