import { guided } from '../../types';
const r = String.raw;

export default guided({
  goal: 'לשלב ישרים מקבילים עם סכום זוויות במשולש, זווית חיצונית וקווי עזר',
  minutes: 7,
  steps: [
    {
      kind: 'predict',
      title: 'קו שבור בין מקבילים',
      text: r`נתון $AB \parallel CD$, ונקודה $E$ ביניהם יוצרת קו שבור $AEC$ כך ש־$\sphericalangle BAE = 35^\circ$ ו־$\sphericalangle DCE = 50^\circ$ (פונות לאותו צד). מה יהיה $\sphericalangle AEC$?`,
      options: [
        { text: r`$85^\circ$ (סכום שתי הזוויות)`, say: 'ניחוש מעולה! בואו נראה למה קו עזר אחד הופך את זה למובן מאליו.' },
        { text: r`$95^\circ$`, say: 'קרוב — בואו נבדוק בעזרת קו עזר מקביל.' },
        { text: r`$15^\circ$ (הפרש שתי הזוויות)`, say: 'שימו לב ש־$\\sphericalangle AEC$ רחבה מכל אחת מהן. בואו נראה את החישוב המדויק.' },
      ],
      reveal: r`כשמעבירים דרך $E$ קו עזר $EF \parallel AB$, הוא מקביל גם ל־$CD$. הוא מחלק את $\sphericalangle AEC$ לשתי זוויות מתחלפות: $35^\circ$ ו־$50^\circ$, ולכן $\sphericalangle AEC = 35^\circ + 50^\circ = 85^\circ$.`,
    },
    {
      kind: 'input',
      title: 'משולש בין שני מקבילים',
      text: r`ב־$\triangle ABC$ מעבירים דרך $A$ ישר $DE \parallel BC$ ($D$ בצד של $B$, $E$ בצד של $C$). נתון $\sphericalangle DAB = 54^\circ$ ו־$\sphericalangle EAC = 68^\circ$. חשבו את $\sphericalangle BAC$.`,
      before: r`\sphericalangle BAC =`,
      answer: { kind: 'number', value: 58, tol: 0.01, display: r`58^\circ` },
      wrong: [
        { value: 122, say: r`$122^\circ$ הוא סכום שתי הזוויות החיצוניות; חסרו אותו מ־$180^\circ$.` },
        { value: 68, say: 'בדקו שסכום שלוש הזוויות על הישר $DE$ ליד $A$ הוא $180^\\circ$.' },
      ],
      help: {
        nudge: r`שלוש הזוויות $\sphericalangle DAB$, $\sphericalangle BAC$ ו־$\sphericalangle EAC$ יוצרות יחד קו ישר.`,
        sub: {
          ask: r`מהו סכום שלוש הזוויות על הישר $DE$ בנקודה $A$?`,
          options: [
            { text: r`$180^\circ$`, say: r`נכון! חשבו $180 - 54 - 68$.`, ok: true },
            { text: r`$360^\circ$`, say: 'זווית שטוחה על קו ישר היא $180^\\circ$, לא $360^\\circ$.' },
          ],
        },
        explain: r`$\sphericalangle BAC = 180^\circ - 54^\circ - 68^\circ = 58^\circ$. ושימו לב: $\sphericalangle B = 54^\circ$ ו־$\sphericalangle C = 68^\circ$ (מתחלפות), כך שגם במשולש $54+68+58=180^\circ$.`,
      },
      done: 'זו בדיוק גם ההוכחה שסכום הזוויות בכל משולש הוא $180^\\circ$!',
    },
    {
      kind: 'choice',
      title: 'זווית חיצונית ומקבילים',
      text: r`ב־$\triangle ABC$, הישר $DE$ מקביל ל־$BC$ ($D$ על $AB$, $E$ על $AC$). נתון $\sphericalangle ADE = 62^\circ$ ו־$\sphericalangle A = 45^\circ$. מהי הזווית החיצונית למשולש $\triangle ABC$ ליד קודקוד $C$?`,
      options: [
        { text: r`$107^\circ$`, say: r`מדויק! $\sphericalangle B = \sphericalangle ADE = 62^\circ$ (מתאימות), והחיצונית ב־$C$ היא $\sphericalangle A + \sphericalangle B = 45^\circ + 62^\circ = 107^\circ$.`, ok: true },
        { text: r`$73^\circ$`, say: r`$73^\circ$ היא הזווית **הפנימית** $\sphericalangle C$, לא החיצונית.` },
        { text: r`$118^\circ$`, say: 'החסרתם את $62^\\circ$ מ־$180^\\circ$, אבל הזווית החיצונית ב־$C$ היא סכום $\\sphericalangle A + \\sphericalangle B$.' },
      ],
      help: {
        nudge: r`מצאו קודם את $\sphericalangle B$ באמצעות זוויות מתאימות, ואז חברו $\sphericalangle A + \sphericalangle B$.`,
        explain: r`$\sphericalangle B = \sphericalangle ADE = 62^\circ$ (מתאימות בין מקבילים). הזווית החיצונית ב־$C$ שווה לסכום שתי הפנימיות שאינן צמודות לה: $45^\circ + 62^\circ = 107^\circ$.`,
      },
      done: 'שילוב של מתאימות וזווית חיצונית חוסך שלב מיותר של חישוב הזווית הפנימית.',
    },
    {
      kind: 'order',
      title: 'סדרו את ההוכחה בקו שבור',
      text: r`נתון $AB \parallel CD$ ונקודה $E$ ביניהם עם $\sphericalangle BAE = 35^\circ$ ו־$\sphericalangle DCE = 50^\circ$. סדרו את שלבי החישוב של $\sphericalangle AEC$.`,
      lines: [
        { text: r`מעבירים דרך $E$ קו עזר $EF \parallel AB$, ולכן $EF \parallel CD$ (חוק המעבר)`, why: 'קודם בונים את קו העזר ומסבירים למה הוא מקביל לשני הישרים.' },
        { text: r`$\sphericalangle AEF = 35^\circ$ ו־$\sphericalangle CEF = 50^\circ$, זוויות מתחלפות בין מקבילים`, why: 'משתמשים במקבילות של קו העזר כדי להעביר את שתי הזוויות.' },
        { text: r`$\sphericalangle AEC = 35^\circ + 50^\circ = 85^\circ$, חיבור זוויות סמוכות`, why: 'בסוף מחברים את שני החלקים.' },
      ],
      help: {
        nudge: 'קודם קו עזר, אחר כך מתחלפות, ובסוף חיבור.',
        explain: 'קו העזר המקביל מפצל את $\\sphericalangle AEC$ לשתי זוויות מתחלפות שסכומן $85^\\circ$.',
      },
      done: 'שלוש שורות קבועות לכל בעיית קו שבור בין מקבילים.',
    },
    {
      kind: 'find',
      title: 'איפה הטעות בזוג המקבילים?',
      text: r`במרובע $ABCD$ נתון **רק** $AB \parallel CD$ (לא נתון $AD \parallel BC$), ויש אלכסון $AC$. מצאו את השורה השגויה.`,
      lines: [
        { text: r`$\sphericalangle BAC = \sphericalangle ACD$, מתחלפות בין $AB \parallel CD$`, say: 'תקין: שתי הזוויות נשענות על $AB$ ועל $CD$.' },
        { text: r`$\sphericalangle DAC = \sphericalangle ACB$, מתחלפות בין מקבילים`, say: 'זו הטעות! הזוויות הללו שייכות לזוג $AD$ ו־$BC$, שעליו לא נתונה מקבילות.', wrong: true },
      ],
      help: {
        nudge: 'בדקו על אילו שתי צלעות נשענת כל זווית.',
        explain: 'רק $AB \parallel CD$ נתון, ולכן רק $\\sphericalangle BAC = \\sphericalangle ACD$ מובטח.',
      },
      done: 'בדיקה של זוג הצלעות המדויק מונעת את אחת הטעויות השכיחות בגאומטריה.',
    },
    {
      kind: 'recap',
      title: 'במילים שלכם',
      text: 'מתי כדאי להוסיף קו עזר מקביל, ולמה מותר להסיק שהוא מקביל לשני הישרים?',
      points: [
        'כשיש קו שבור (ברך) בין שני מקבילים בלי חותך ישר',
        'שני ישרים המקבילים לישר שלישי מקבילים זה לזה',
        'הקו מפצל את הזווית לשני חלקים שמתחברים למקבילים כמתחלפות או חד־צדדיות',
      ],
      model: 'כשיש קודקוד שבור בין שני מקבילים, מעבירים דרכו קו עזר מקביל לאחד מהם. לפי חוק המעבר הוא מקביל גם לשני, וכך מתקבלות זוויות מתחלפות או חד־צדדיות שמאפשרות לחשב את הזווית.',
    },
  ],
  takeaways: [
    'קו עזר מקביל דרך קודקוד שבור פותח מיד זוויות מתחלפות משני הצדדים.',
    'שילוב מקבילים עם סכום זוויות במשולש וזווית חיצונית מאפשר לעבור בקלות בין זוויות.',
  ],
});
