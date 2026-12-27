import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g10-roots/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'RootLab', title: 'פרבולה והשורש שלה', topic: 'g10-roots', tryIt: 'גררו את קודקוד הפרבולה אל מתחת לציר, והחליפו את הכיוון שלה.', notice: 'הגרף של השורש מתחיל ונגמר בנקודות האפס של הפרבולה. כשהקודקוד מתחת לציר, אין שם נקודה בגרף של השורש, כי למספר שלילי אין שורש.' },
];
export default sims;
