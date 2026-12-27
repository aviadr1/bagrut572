import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g10-lines/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'LineLab', title: 'שתי נקודות וישר', topic: 'g10-lines', tryIt: 'גררו את $A$ ואת $B$, וראו איך השיפוע והמשוואה משתנים יחד איתן.', notice: 'כל שתי נקודות על אותו ישר נותנות אותה משוואה. ישר אנכי הוא היחיד שאין לו שיפוע.' },
  { name: 'TwoLines', title: 'שני ישרים', topic: 'g10-lines', tryIt: 'סובבו את הישר השני עד שהוא מקביל לראשון, ואז עד שהוא מאונך לו.', notice: 'שיפועים שווים: מקבילים או אותו ישר. מכפלת שיפועים $-1$: מאונכים. בכל מקרה אחר יש נקודת חיתוך אחת.' },
  { name: 'ShapeLab', title: 'מעבדת מרובעים', topic: 'g10-lines', tryIt: 'בנו מלבן נטוי, ובדקו אותו לפי שיפועים, אורכים ואלכסונים.', notice: 'אותה צורה אפשר להוכיח בכמה דרכים. מבט בציור לא מספיק: אם קודקוד אחד זז במשבצת אחת, זה כבר לא מלבן.' },
];
export default sims;
