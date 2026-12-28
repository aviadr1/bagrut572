import { guided } from '../../types';
const r = String.raw;

export default guided({
  goal: 'לזהות ולהוכיח תבניות המשלבות משולש שווה שוקיים וישרים מקבילים',
  minutes: 7,
  steps: [
    {
      kind: 'predict',
      title: 'חוצה זווית + מקביל = מה נולד?',
      text: r`ב־$\triangle ABC$, $BD$ חוצה את $\sphericalangle B$, ומעבירים דרך $D$ ישר $DE \parallel BC$ ($E$ על $AB$). איזו צורה מיוחדת תיווצר ב־$\triangle EBD$?`,
      options: [
        { text: 'משולש שווה שוקיים ($EB = ED$)', say: 'בול! זוויות מתחלפות מעתיקות את חצי הזווית אל $\\triangle EBD$.' },
        { text: 'משולש ישר זווית', say: 'לאו דווקא — אבל כן נוצרות שתי זוויות שוות!' },
      ],
      reveal: 'חוצה הזווית והמקביל תמיד יוצרים שתי זוויות שוות ב־$\\triangle EBD$, ולכן $EB = ED$.',
    },
    {
      kind: 'order',
      title: 'תבנית הזהב: חוצה זווית + מקביל',
      text: r`ב־$\triangle ABC$, $BD$ חוצה את $\sphericalangle ABC$ ($D$ על $AC$), ודרך $D$ מעבירים $DE \parallel BC$ ($E$ על $AB$). סדרו את ההוכחה ש־$EB = ED$.`,
      lines: [
        { text: r`$\sphericalangle EBD = \sphericalangle DBC$, כי $BD$ חוצה את $\sphericalangle ABC$`, why: 'פותחים בנתון של חוצה הזווית.' },
        { text: r`$\sphericalangle EDB = \sphericalangle DBC$, זוויות מתחלפות בין מקבילים ($DE \parallel BC$)`, why: 'המקבילים מעבירים את הזווית התחתונה אל תוך $\\triangle EBD$.' },
        { text: r`$\sphericalangle EBD = \sphericalangle EDB$, כלל המעבר`, why: 'משווים בין שתי הזוויות שב־$\\triangle EBD$ לפני שמסיקים שווה שוקיים.' },
        { text: r`$EB = ED$, מול זוויות שוות במשולש מונחות צלעות שוות`, why: 'המסקנה על אורכי הצלעות מגיעה אחרונה.' },
      ],
      help: {
        nudge: 'קודם חוצה זווית, אחר כך מתחלפות בין מקבילים, אז כלל המעבר, ובסוף צלעות שוות.',
        explain: 'חוצה הזווית והמקביל נותנים שתי זוויות שוות ב־$\\triangle EBD$, ומול זוויות שוות מונחות צלעות שוות: $EB = ED$.',
      },
      done: 'התבנית הזאת חוזרת במבחנים שוב ושוב — ברגע שרואים חוצה זווית + מקביל, מחפשים מיד שווה שוקיים!',
    },
    {
      kind: 'input',
      title: 'חישוב היקף בעזרת התבנית',
      text: r`ב־$\triangle ABC$, $BD$ חוצה את $\sphericalangle B$ ו־$CD$ חוצה את $\sphericalangle C$ ($D$ בתוך המשולש). דרך $D$ מעבירים ישר מקביל ל־$BC$ החותך את $AB$ ב־$E$ ואת $AC$ ב־$F$. נתון $AB = 9$ ס״מ ו־$AC = 11$ ס״מ. מהו היקף $\triangle AEF$?`,
      before: r`P_{\triangle AEF}=`,
      answer: { kind: 'number', value: 20, tol: 0.01, display: '20' },
      wrong: [
        { value: 10, say: r`זה לא קטע אמצעים — אין נתון ש־$E$ ו־$F$ הם אמצעי הצלעות. חשבו $ED = EB$ ו־$FD = FC$.` },
        { value: 18, say: r`בדקו את הסכום $AB + AC = 9 + 11$.` },
      ],
      help: {
        nudge: r`השתמשו בתבנית פעמיים: $ED = EB$ וגם $FD = FC$. עכשיו החליפו את $EF$ ב־$ED + DF$.`,
        sub: {
          ask: r`למה שווה ההיקף $AE + ED + DF + FA$ לאחר שמציבים $ED = EB$ ו־$DF = FC$?`,
          options: [
            { text: r`$AB + AC$`, say: r`מדויק! $(AE + EB) + (AF + FC) = AB + AC = 9 + 11 = 20$.`, ok: true },
            { text: r`$\frac{AB + AC}{2}$`, say: r`אין כאן חלוקה לשניים — כל קטע מוחלף בקטע שווה לו, כך שמתקבל $AB + AC$ השלם.` },
          ],
        },
        explain: r`מכיוון ש־$ED = EB$ ו־$DF = FC$, היקף $\triangle AEF$ הוא $AE + ED + DF + AF = (AE + EB) + (AF + FC) = AB + AC = 9 + 11 = 20$ ס״מ.`,
      },
      done: 'תוצאה יפהפייה: ההיקף של $\\triangle AEF$ תמיד שווה ל־$AB + AC$, בלי קשר לאורך $BC$!',
    },
    {
      kind: 'choice',
      title: 'חוצה זווית חיצונית לראש',
      text: r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC$) זווית הבסיס היא $50^\circ$. $AD$ חוצה את הזווית החיצונית ליד $A$. מדוע $AD \parallel BC$?`,
      options: [
        { text: r`הזווית החיצונית היא $100^\circ$, כל חצי שלה הוא $50^\circ$, ומתקבלות זוויות מתחלפות שוות ל־$50^\circ$`, say: 'מדויק! סכום זוויות הבסיס הוא $100^\\circ$, חוצה הזווית נותן $50^\\circ$, וזו בדיוק זווית הבסיס.', ok: true },
        { text: r`כי $AD$ מאונך לבסיס $BC$`, say: '$AD$ מקביל ל־$BC$, לא מאונך לו.' },
        { text: r`כי זווית הראש היא $100^\circ$`, say: 'זווית הראש היא $180 - 50 - 50 = 80^\\circ$; הזווית החיצונית היא $100^\\circ$.' },
      ],
      help: {
        nudge: 'חשבו את הזווית החיצונית ב־$A$ (סכום שתי זוויות הבסיס) וחלקו אותה ב־$2$.',
        explain: 'הזווית החיצונית היא $50^\\circ + 50^\\circ = 100^\\circ$. החוצה מחלק אותה ל־$50^\\circ$ ו־$50^\\circ$, ושוויון זוויות מתחלפות עם $\\sphericalangle C = 50^\\circ$ מוכיח $AD \\parallel BC$.',
      },
      done: 'אותו רעיון עובד לכל זווית בסיס $\\alpha$, לא רק ל־$50^\\circ$.',
    },
    {
      kind: 'find',
      title: 'מצאו את הפער בהוכחה',
      text: r`במשולש שווה שוקיים $\triangle ABC$ ($AB = AC$) מעבירים $DE \parallel BC$ ($D$ על $AB$, $E$ על $AC$). תלמיד רצה להוכיח $AD = AE$. איזו שורה שגויה?`,
      lines: [
        { text: r`$\sphericalangle B = \sphericalangle C$, זוויות בסיס במשולש שווה שוקיים`, say: 'תקין: נתון $AB = AC$.' },
        { text: r`$\sphericalangle ADE = \sphericalangle B$ ו־$\sphericalangle AED = \sphericalangle C$, מתאימות בין מקבילים`, say: 'תקין: $DE \\parallel BC$.' },
        { text: r`$AD = DB$, כי $DE$ מקביל ל־$BC$`, say: 'זו הטעות! מקביל לבסיס לא חייב לעבור דרך האמצע; מה שנובע מהזוויות השוות הוא $AD = AE$.', wrong: true },
      ],
      help: {
        nudge: 'האם $DE \\parallel BC$ לבדו אומר ש־$D$ היא אמצע $AB$?',
        explain: 'מקביל לבסיס מעתיק את זוויות הבסיס השוות ומוכיח $AD = AE$, אבל לא אומר ש־$D$ היא אמצע $AB$.',
      },
      done: 'בדיקה מעולה: אל תבלבלו בין ״מקביל לבסיס״ לבין ״קטע אמצעים״.',
    },
    {
      kind: 'recap',
      title: 'במילים שלכם',
      text: 'איך מזהים ומוכיחים שווה שוקיים כשיש מקבילים וחוצה זווית?',
      points: [
        'מסמנים את חצאי הזווית באות $\\alpha$',
        'מעבירים את $\\alpha$ דרך זוויות מתחלפות בין מקבילים',
        'מסיקים שתי זוויות שוות באותו משולש ולכן צלעות שוות',
      ],
      model: 'מסמנים את שני חלקי הזווית החצויה ב-α, מעבירים אחת מהן כזווית מתחלפת בין מקבילים, וכך מקבלים משולש עם שתי זוויות שוות שצלעותיו שמולן שוות.',
    },
  ],
  takeaways: [
    'חוצה זווית + ישר מקביל $\\Leftarrow$ משולש שווה שוקיים.',
    'סימון באותיות ($\\alpha$, $\\beta$) חושף מיד שוויונות בין משולשים.',
  ],
});
