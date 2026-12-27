import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g10-roots/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'RootLab', title: 'מה שמתחת לשורש', topic: 'g10-roots', tryIt: 'גררו את קודקוד הפרבולה אל מתחת לציר, והחליפו את הכיוון שלה.', notice: 'נקודות האפס של הפרבולה הן קצות הגרף של השורש. קודקוד מתחת לציר לא מופיע בו בכלל.' },
];
export default sims;
