/** Numbers and replies of the page "חוט, שני נעצים וכדור הארץ". */
import { fmt } from '../../../lib/plot/math';
import type { Said } from '../Story';

/** Earth's orbit in millions of km. */
export const AXIS = 149.6; export const ECC = 0.0167;
/** Angle E on the orbit `m` months after the closest point, from Kepler's equation. */
export function orbitAngle(m: number): number { const M = (m / 12) * 2 * Math.PI; let E = M; for (let i = 0; i < 20; i++) E = M + ECC * Math.sin(E); return E; }
export const sunDistance = (m: number): number => AXIS * (1 - ECC * Math.cos(orbitAngle(m)));
export const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'] as const;
export const SUN_ROWS = [0, 3, 6, 9];
export type SeasonGuess = '' | 'near' | 'far' | 'same';
export function seasonReply(g: SeasonGuess, seen: number[]): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז הזיזו את כדור הארץ לאורך השנה.', done: false };
  const said = { near: 'ניחשתם שבקיץ אנחנו קרובים יותר.', far: 'ניחשתם שבקיץ אנחנו רחוקים יותר.', same: 'ניחשתם שהמרחק לא משתנה.' }[g];
  if (!seen.includes(0) || !seen.includes(6)) return { text: `${said} בדקו את ינואר ואת יולי.`, done: false };
  const [jan, jul] = [fmt(sunDistance(0), 1), fmt(sunDistance(6), 1)];
  return { text: `${said} ${{ near: `זה נשמע הגיוני, כי קרוב למדורה חם יותר. אבל ביולי המרחק הוא $${jul}$ מיליון ק״מ, ובינואר רק $${jan}$.`, far: `כך יצא: ביולי $${jul}$ מיליון ק״מ, ובינואר $${jan}$. לכן המרחק הוא לא הסיבה לקיץ.`, same: `הוא כמעט לא משתנה, ולכן המסלול נראה כמו מעגל. ובכל זאת יש הבדל: $${jan}$ מיליון ק״מ בינואר ו $${jul}$ ביולי.` }[g]}`, done: true };
}

/** A string of length 10 between two pins, 2c apart. */
export const STRING = 10;
export const halfHeight = (gap: number): number => Math.sqrt((STRING / 2) ** 2 - (gap / 2) ** 2);
export const GAPS = [8, 6, 0];
export type PinGuess = '' | 'round' | 'long' | 'small';
export function pinReply(g: PinGuess, seen: number[]): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז קרבו את הנעצים.', done: false };
  const said = { round: 'ניחשתם שהצורה תהיה עגולה יותר.', long: 'ניחשתם שהצורה תהיה מוארכת יותר.', small: 'ניחשתם שתצא אותה צורה, קטנה יותר.' }[g];
  if (seen.length < GAPS.length) return { text: `${said} קרבו את הנעצים עד הסוף, וגררו גם את העיפרון.`, done: false };
  return { text: `${said} ${{ round: 'כך קרה. חצי הגובה עלה מ $3$ ל $4$ ול $5$, וכששני הנעצים באותו חור יצא מעגל.', long: 'יצא הפוך: חצי הגובה עלה מ $3$ ל $5$, וחצי הרוחב נשאר $5$. כשהנעצים קרובים פחות חוט מתבזבז על הדרך ביניהם, ונשאר יותר לגובה.', small: 'אבל החוט לא התקצר. הרוחב לא השתנה, והגובה דווקא גדל: חצי הגובה עלה מ $3$ ל $5$.' }[g]}`, done: true };
}

/** Circle of radius 5 whose heights are multiplied by k. */
export const areaAt = (k: number): number => 25 * Math.PI * k;
export const SQUASH = [1, 0.6, 0.4];
export type AreaGuess = '' | 'k' | 'kk' | 'same';
export function areaReply(g: AreaGuess, seen: number[]): Said {
  if (!g) return { text: 'בחרו ניחוש, ואז כווצו את המעגל.', done: false };
  const said = { k: 'ניחשתם פי $0.6$.', kk: 'ניחשתם פי $0.36$.', same: 'ניחשתם שהשטח לא ישתנה.' }[g];
  if (!seen.includes(0.6)) return { text: `${said} הביאו את הכיווץ ל $0.6$ ובדקו.`, done: false };
  return { text: `${said} ${{ k: 'כך יצא: $47.12$ במקום $78.54$. כל פס נשאר ברוחב שלו, וגובהו נכפל ב $0.6$.', kk: 'זה היה קורה אילו כיווצנו גם את הרוחב. כאן כל פס נשאר ברוחב שלו, ורק הגובה נכפל ב $0.6$. לכן השטח ירד מ $78.54$ ל $47.12$.', same: 'הצורה לא התרחבה כדי לפצות. כל פס נשאר ברוחב שלו וגובהו נכפל ב $0.6$, ולכן השטח ירד מ $78.54$ ל $47.12$.' }[g]}`, done: true };
}
