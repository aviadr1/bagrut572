import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g10-trig/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'RightTriangleLab', title: 'משולש ישר זווית: זווית וגודל', topic: 'g10-trig', tryIt: 'הגדילו את היתר בלי לשנות את הזווית, ואחר כך שנו רק את הזווית.', notice: 'כשהמשולש גדל כל האורכים משתנים, אבל שלושת היחסים נשארים. רק הזווית משנה אותם.' },
  { name: 'ArmsArea', title: 'שטח משולש ושתי זרועות', topic: 'g10-trig', tryIt: 'פתחו את הזווית מ־$0^\\circ$ עד $180^\\circ$ ועקבו אחרי הגובה.', notice: 'השטח גדל עד $90^\\circ$ ואז קטן בחזרה. $\\alpha$ ו־$180^\\circ-\\alpha$ נותנות אותו גובה, ולכן אותו שטח.' },
];
export default sims;
