/** Key: unit id. What the technique really does and why it is interesting: 1-3 sentences, $math$ allowed. */
const R = String.raw, L = 'g9-probability/';
const why: Record<string, string> = {
  [`${L}01-basic-and-two-stage/01-basic-and-complement`]:
    R`מה הסיכוי ששני תלמידים בכיתה נולדו באותו יום? הרבה יותר גבוה ממה שנדמה — והדרך המהירה לגלות זאת היא לחשב דווקא את הסיכוי המשלים שכולם נולדו בימים שונים.`,
  [`${L}01-basic-and-two-stage/02-table-and-tree`]:
    R`ההסתברות נולדה ב־1654 כששני מתמטיקאים, פסקל ופרמה, התווכחו איך לחלק כסף במשחק שנעצר באמצע. טבלה ודיאגרמת עץ הן הדרך לפרוש כל תרחיש אפשרי בלי שום ניחוש.`,
  [`${L}01-basic-and-two-stage/03-without-replacement`]:
    R`במשחק קלפים, בבדיקת איכות במפעל ובהגרלה — כל שליפה משנה את מה שנשאר בשק. עץ ללא החזרה עוקב אחרי השינוי הזה וחושף למה הסיכוי בשלב השני תלוי במה שקרה בראשון.`,
};
export default why;
