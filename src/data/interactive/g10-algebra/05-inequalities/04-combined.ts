import { guided, type Figure, type Mark } from '../../types';
const r = String.raw;
type Part = [number | null, number | null, boolean?, boolean?];
const axis = (label: string, ...parts: Part[]): Figure => ({ label, x: [-5, 7], y: [-1.5, 1.2], aspect: 0.24, axes: false, grid: false, draw: [
  { m: 'arrow', a: [-4.8, 0], b: [6.8, 0], color: 'muted' },
  ...[-2, 0, 3].map((v): Mark => ({ m: 'text', at: [v, -1.2], text: v < 0 ? `−${-v}` : String(v), anchor: 'middle' })),
  ...parts.flatMap(([a, b, sa, sb]): Mark[] => [{ m: 'seg', a: [a ?? -4.6, 0], b: [b ?? 6.4, 0], color: 'a', width: 5 }, ...(a === null ? [] : [{ m: 'dot' as const, at: [a, 0] as [number, number], color: 'a' as const, hollow: !sa }]), ...(b === null ? [] : [{ m: 'dot' as const, at: [b, 0] as [number, number], color: 'a' as const, hollow: !sb }])])] });
export default guided({
  goal: 'לשלב כמה תנאים, ולכתוב את התשובה נכון',
  minutes: 7,
  steps: [
    {
      kind: 'match', title: 'ציר וכתיבה', text: 'התאימו לכל ציור את הכתיבה שלו.',
      pairs: [
        { left: axis('בין מינוס 2 ל-3, קצוות ריקים', [-2, 3]), right: r`$-2\lt x\lt3$`, hint: r`קטע אחד, והעיגולים ריקים.` },
        { left: axis('משמאל למינוס 2 ומימין ל-3, קצוות ריקים', [null, -2], [3, null]), right: r`$x\lt-2$ או $x\gt3$`, hint: r`שני חלקים. צריך ״או״.` },
        { left: axis('ממינוס 2, מלא, ימינה', [-2, null, true]), right: r`$x\ge-2$`, hint: r`העיגול מלא, ולכן $-2$ שייך.` },
        { left: axis('עד 3, מלא, שמאלה', [null, 3, false, true]), right: r`$x\le3$`, hint: r`החלק השמאלי, כולל $3$.` },
      ],
      help: { nudge: r`כמה חלקים מסומנים? העיגול מלא או ריק?`, explain: r`חלק אחד בין שני קצוות נכתב בשורה אחת. שני חלקים נפרדים נכתבים עם ״או״.` },
      done: r`אם אתם לא בטוחים איך לכתוב תשובה, ציירו אותה קודם על ציר המספרים.`,
    },
    {
      kind: 'choice', title: 'וגם מול או', text: r`$x\gt-1$, $\;x\lt4$. מה ההבדל בין ״וגם״ ל״או״ ביניהם?`,
      options: [
        { text: r`״וגם״ נותן $-1\lt x\lt4$, ו״או״ נותן את כל המספרים`, ok: true, say: r`כל מספר גדול מ־$-1$ או קטן מ־$4$.` },
        { text: r`״וגם״ נותן את כל המספרים, ו״או״ את הקטע`, say: r`ב״וגם״ צריך לקיים את שני התנאים, ולכן מתאימים פחות מספרים.` },
        { text: 'אין הבדל', say: r`בדקו את $10$: הוא מקיים רק תנאי אחד.` },
      ],
      help: { nudge: r`קחו את $x=10$. אילו תנאים הוא מקיים?`, explain: r`$10$ גדול מ־$-1$ אבל לא קטן מ־$4$. ב״או״ הוא מתקבל, ב״וגם״ לא.` },
      done: r`ב״וגם״ צריך לקיים את שני התנאים, וב״או״ מספיק אחד. לכן ב״או״ מתקבלים יותר מספרים.`,
    },
    {
      kind: 'blanks', title: 'שני תנאים יחד', text: r`$x^2-x-12\lt0$ וגם $2-x\le1$.`,
      lines: [r`ראשון: $[[1]]\lt x\lt[[2]]$`, r`שני: $x[[3]]1$`, r`יחד: $[[4]]$`],
      blanks: [
        { answer: '-3', others: [{ tex: '-4', say: r`$(x-4)(x+3)$. מה מאפס את $x+3$?` }, { tex: '3', say: r`$x+3=0$ נותן $-3$.` }] },
        { answer: '4', others: [{ tex: '3', say: r`$(x-4)(x+3)=x^2-x-12$.` }, { tex: '12', say: r`$12$ הוא המכפלה.` }] },
        { answer: r`\ge`, others: [{ tex: r`\le`, say: r`$-x\le-1$. חילוק ב־$-1$ מהפך.` }] },
        { answer: r`1\le x\lt4`, others: [{ tex: r`-3\lt x\le1`, say: r`צריך $x\ge1$. זה החלק השני של הקטע.` }, { tex: r`x\gt-3`, say: r`זה מה שמתקבל ב״או״.` }] },
      ],
      help: { nudge: r`פתרו כל אחד לחוד, ציירו זה מעל זה.`, explain: r`$-3\lt x\lt4$ וגם $x\ge1$: החפיפה $1\le x\lt4$.` },
      done: r`$1$ שייך לפתרון ו־$4$ לא, כי באחד התנאים יש $\ge$ ובשני $\lt$.`,
    },
    {
      kind: 'find', title: 'טעות בכתיבה', text: r`באילו $x$ מתקיים $x^2-8x+12\ge0$?`,
      lines: [
        { text: r`השורשים $2$ ו־$6$`, say: r`תקין: סכום $8$, מכפלה $12$.` },
        { text: r`הפרבולה פתוחה כלפי מעלה, ולכן התשובה בחוץ`, say: r`תקין.` },
        { text: r`$2\ge x\ge6$`, wrong: true, say: r`זה אומר ש־$2\ge6$. שני חלקים נכתבים: $x\le2$ או $x\ge6$.` },
      ],
      help: { nudge: r`קראו כל שורה בקול, מקצה לקצה.`, explain: r`אין $x$ שקטן מ־$2$ וגם גדול מ־$6$. כותבים $x\le2$ או $x\ge6$.` },
      done: r`הפתרון עצמו היה נכון, אבל מה שנכתב אומר משהו אחר. לכן כדאי לקרוא שוב את התשובה אחרי שכותבים אותה.`,
    },
    {
      kind: 'input', title: 'לבד', text: r`$f(x)=x^2-9$ ו־$g(x)=x+3$. כמה מספרים שלמים מקיימים $f(x)\lt g(x)$ וגם $x\gt0$?`, answer: { kind: 'number', value: 3, display: '3' },
      wrong: [{ value: 4, say: r`ב־$x=4$ הגרפים נפגשים: $7=7$. זה לא $\lt$.` }, { value: 6, say: r`אלה כל השלמים בין $-3$ ל־$4$. יש גם תנאי $x\gt0$.` }, { value: 2, say: r`בדקו גם את $x=3$: $0\lt6$.` }],
      help: { nudge: r`$x^2-x-12\lt0$.`, sub: { ask: r`מה הפתרון של $x^2-x-12\lt0$?`, options: [{ text: r`$-3\lt x\lt4$`, ok: true, say: r`עכשיו רק החיוביים.` }, { text: r`$x\lt-3$ או $x\gt4$`, say: r`$\lt0$ הוא בין השורשים.` }] }, explain: r`$0\lt x\lt4$: המספרים $1,2,3$.` },
      done: r`קודם כל תנאי לחוד, ורק אחר כך יחד.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`מתי כותבים תשובה בשורה אחת, כמו $1\lt x\lt4$, ומתי חייבים את המילה ״או״?`,
      points: ['שורה אחת רק כשהמספר נמצא בין שני הקצוות', 'שני חלקים נפרדים נכתבים עם או', r`$1\gt x\gt4$ לא מתאר אף מספר`],
      model: r`$1\lt x\lt4$ אומר שני דברים יחד: $x$ גדול מ־$1$ וגם קטן מ־$4$. זה מתאים לקטע אחד. אם הפתרון הוא שני חלקים נפרדים, אין מספר שנמצא בשניהם, ולכן כותבים $x\lt1$ או $x\gt4$.`,
    },
  ],
  takeaways: ['וגם: רק החפיפה. או: כל מה שמסומן.', r`שני חלקים: $x\lt1$ או $x\gt4$, אף פעם לא $1\gt x\gt4$.`],
});
