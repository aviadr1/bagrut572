import type { FormulaGroup } from '../../formulas';

const R = String.raw, T = 'g9-similarity/';
const formulas: FormulaGroup[] = [
  {
    id: 'g9-similarity',
    title: 'דמיון משולשים',
    topic: 'g9-similarity',
    items: [
      {
        title: 'פרופורציית הצלעות בדמיון',
        tex: R`\frac{AB}{DE}=\frac{BC}{EF}=\frac{AC}{DF}=k`,
        link: `${T}01-similarity-theorems/01-ratio-and-aa`,
        note: R`כאשר $\triangle ABC\sim\triangle DEF$. סדר האותיות קובע אילו צלעות מתאימות.`,
        keys: 'יחס דמיון צלעות מתאימות פרופורציה',
      },
      {
        title: 'משפט דמיון זווית זווית',
        tex: R`\sphericalangle A=\sphericalangle D,\;\sphericalangle B=\sphericalangle E\;\Rightarrow\;\triangle ABC\sim\triangle DEF`,
        link: `${T}01-similarity-theorems/01-ratio-and-aa`,
        note: 'מספיקות שתי זוויות שוות; הזווית השלישית שווה אוטומטית.',
        keys: 'ז.ז זוויות שוות דמיון',
      },
      {
        title: 'משפט דמיון צלע זווית צלע',
        tex: R`\frac{AB}{DE}=\frac{AC}{DF},\;\sphericalangle A=\sphericalangle D\;\Rightarrow\;\triangle ABC\sim\triangle DEF`,
        link: `${T}01-similarity-theorems/02-sas-and-sss`,
        note: 'הזווית חייבת להיות כלואה בין שתי הצלעות שביחס.',
        keys: 'צ.ז.צ זווית כלואה',
      },
      {
        title: 'משפט דמיון צלע צלע צלע',
        tex: R`\frac{AB}{DE}=\frac{BC}{EF}=\frac{AC}{DF}\;\Rightarrow\;\triangle ABC\sim\triangle DEF`,
        link: `${T}01-similarity-theorems/02-sas-and-sss`,
        note: 'בודקים התאמה לפי סדר הגודל: קצרה לקצרה, בינונית לבינונית, ארוכה לארוכה.',
        keys: 'צ.צ.צ שלוש צלעות',
      },
      {
        title: 'ישר מקביל לצלע במשולש',
        tex: R`DE\parallel BC\;\Rightarrow\;\triangle ADE\sim\triangle ABC`,
        link: `${T}01-similarity-theorems/03-parallel-similarity`,
        note: R`ולכן $\frac{AD}{AB}=\frac{AE}{AC}=\frac{DE}{BC}$, וגם $\frac{AD}{DB}=\frac{AE}{EC}$.`,
        keys: 'מקבילים תאלס זוויות מתאימות',
      },
      {
        title: 'יחס היקפים וקווים מיוחדים',
        tex: R`\frac{P_{\triangle ABC}}{P_{\triangle DEF}}=\frac{h_1}{h_2}=\frac{m_1}{m_2}=\frac{l_1}{l_2}=k`,
        link: `${T}02-ratios-and-areas/01-perimeters-and-lines`,
        note: 'היקפים, גבהים, תיכונים וחוצי זוויות מתאימים מתייחסים כמו יחס הדמיון.',
        keys: 'היקף גובה תיכון חוצה זווית',
      },
      {
        title: 'יחס שטחים בדמיון משולשים',
        tex: R`\frac{S_{\triangle ABC}}{S_{\triangle DEF}}=k^2`,
        link: `${T}02-ratios-and-areas/02-area-ratio`,
        note: R`כשמגדילים כל אורך פי $k$, השטח גדל פי $k^2$. בחזרה מיחס שטחים: $k=\sqrt{\frac{S_1}{S_2}}$.`,
        keys: 'שטח ריבוע יחס הדמיון',
      },
    ],
  },
];
export default formulas;
