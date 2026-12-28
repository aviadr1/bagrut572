/** Key: unit id. What the technique really does and why it is interesting: 1-3 sentences, $math$ allowed. */
const L = 'g9-probability/';
const why: Record<string, string> = {
  [`${L}01-basic-and-two-stage/01-basic-and-complement`]: 'הסתברות הופכת אינטואיציה של סיכוי למספר מדויק בין $0$ ל־$1$. כשקשה לספור את מה שרוצים, המאורע המשלים מאפשר לספור את מה שלא רוצים ולהחסיר מ־$1$.',
  [`${L}01-basic-and-two-stage/02-table-and-tree`]: 'כשיש שני שלבים בזה אחר זה, קל לפספס תוצאות בראש. טבלת אפשרויות ודיאגרמת עץ פורשות את כל המסלולים באופן מסודר כך ששום אפשרות לא נעלמת.',
  [`${L}01-basic-and-two-stage/03-without-replacement`]: 'כשלא מחזירים את מה שהוצאנו, השלב הראשון משנה את מה שנשאר לשלב השני. עדכון המונה והמכנה בעץ מתאר בדיוק את התלות הזו.',
};
export default why;
