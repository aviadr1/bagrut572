import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g10-extremum/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'ExtremumLab', title: 'צורה שמשתנה והגודל שנמדד', topic: 'g10-extremum', tryIt: 'שנו את הצלע של המלבן וצפו בנקודות שנרשמות בגרף. נסו לנחש היכן השטח גדול ביותר, ורק אז פתחו את הגרף המלא.', notice: 'לכל צורה מתאימה נקודה אחת בגרף. הגובה שלה הוא השטח, ולכן הצורה הטובה ביותר היא הנקודה הגבוהה ביותר.' },
];
export default sims;
