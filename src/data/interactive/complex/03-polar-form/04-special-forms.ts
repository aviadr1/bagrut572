import { guided, polar } from '../../types';
import { angle, dot, miss, near, no, ok, pair, plane, sub, tile, wrong } from '../kit';
const r = String.raw;
const unit = (label: string) => plane(1.45, label);

export default guided({
  goal: 'לתקן ביטויים שנראים כמו הצגה קוטבית ואינם תקינים',
  minutes: 7,
  steps: [
    {
      kind: 'manipulate', title: 'מינוס לפני', text: r`הנקודה הכחולה היא $-\text{cis}\,35^\circ$. מודול לא יכול להיות שלילי, אז צריך זווית אחרת. מצאו $\theta$ שעבורה $\text{cis}\,\theta$ מגיע אליה.`,
      widget: {
        ...unit('מעגל היחידה עם cis 35, הנקודה הנגדית לו ונקודה שמסתובבת'),
        params: [angle('t', r`$\theta$`, 0, 355, 5, 0)], drag: [{ name: 'z', r: 1, deg: 't' }],
        draw: ({ t }) => [{ m: 'ring', at: [0, 0], r: 1, dash: true }, dot(polar(1, 35), 'muted', '35°'), dot(polar(1, 215), 'c', '−cis35°'), { m: 'arrow', a: [0, 0], b: polar(1, t), color: 'b' }],
      },
      goal: ({ t }) => t === 215, solution: { t: 215 },
      near: [near(({ t }) => t === 325, r`זו הזווית $-35^\circ$, שיקוף בציר. מינוס לפני הביטוי הופך את **שני** החלקים.`), near(({ t }) => t === 145, r`כאן התהפך רק החלק הממשי.`), near(({ t }) => t === 35, r`זה $\text{cis}\,35^\circ$ בלי המינוס.`), near(({ t }) => t > 180 && t < 270, r`הרביע נכון. כמה בדיוק צריך להוסיף ל־$35^\circ$?`)],
      help: { nudge: r`כפל ב־$-1$ הוא סיבוב. בכמה מעלות?`, sub: sub(r`כתבו את $-1$ בהצגה קוטבית:`, ok(r`$\text{cis}\,180^\circ$`, r`לכן הזוויות מתחברות: $35^\circ+180^\circ$.`), no(r`$\text{cis}(-90^\circ)$`, r`זה $-i$.`)), explain: r`$$\begin{aligned}-\text{cis}\,35^\circ&=\text{cis}\,180^\circ\cdot\text{cis}\,35^\circ\\&=\text{cis}\,215^\circ\end{aligned}$$` },
      done: r`מינוס לפני הוא חצי סיבוב: $-r\,\text{cis}\,\theta=r\,\text{cis}(\theta+180^\circ)$.`,
    },
    {
      kind: 'choice', title: 'מינוס באמצע', text: r`למה שווה $\cos70^\circ-i\sin70^\circ$?`,
      options: [ok(r`$\text{cis}\,290^\circ$`, r`$-70^\circ+360^\circ$.`), no(r`$\text{cis}\,250^\circ$`, r`זה $70^\circ+180^\circ$, המתאים למינוס לפני **הכול**. כאן הממשי נשאר חיובי.`), no(r`$\text{cis}\,110^\circ$`, r`ב־$110^\circ$ הממשי שלילי. כאן הוא $\cos70^\circ>0$.`), no(r`$-\text{cis}\,70^\circ$`, r`המינוס פועל רק על החלק המדומה.`)],
      help: { nudge: r`איזה חלק של $\text{cis}\,70^\circ$ התהפך? איזה שיקוף זה?`, explain: r`רק המדומה התהפך, וזה הצמוד: $\text{cis}(-70^\circ)=\text{cis}\,290^\circ$.` },
      done: r`$\cos\theta-i\sin\theta=\text{cis}(-\theta)$: שיקוף בציר הממשי.`,
    },
    {
      kind: 'manipulate', title: 'סינוס וקוסינוס התחלפו', text: r`הנקודה הכחולה היא $\sin15^\circ+i\cos15^\circ$. מצאו $\theta$ שעבורה $\text{cis}\,\theta$ מגיע אליה.`,
      widget: {
        ...unit('מעגל היחידה עם הישר y=x, הנקודה cis 15 ונקודה כחולה שהיא ההחלפה בין סינוס לקוסינוס'),
        params: [angle('t', r`$\theta$`, 0, 355, 5, 0)], drag: [{ name: 'z', r: 1, deg: 't' }],
        draw: ({ t }) => [{ m: 'ring', at: [0, 0], r: 1, dash: true }, { m: 'seg', a: [-1.2, -1.2], b: [1.2, 1.2], color: 'muted', dash: true }, dot(polar(1, 15), 'muted', '15°'), dot([Math.sin(Math.PI / 12), Math.cos(Math.PI / 12)], 'c'), { m: 'arrow', a: [0, 0], b: polar(1, t), color: 'b' }],
      },
      goal: ({ t }) => t === 75, solution: { t: 75 },
      near: [near(({ t }) => t === 15, r`זו הנקודה לפני ההחלפה.`), near(({ t }) => t === 105, r`הוספתם $15^\circ$ ל־$90^\circ$. החלק הממשי $\sin15^\circ$ חיובי, אז נשארים מימין לציר.`), near(({ t }) => t === 345, r`זה שיקוף בציר הממשי. כאן השיקוף הוא בישר $y=x$.`), near(({ t }) => t > 45 && t < 90, r`קרוב. $\cos15^\circ=\sin$ של איזו זווית?`)],
      help: { nudge: r`החלפה בין שתי הקואורדינטות היא שיקוף בישר $y=x$.`, sub: sub(r`$\sin15^\circ$ שווה לקוסינוס של איזו זווית?`, ok(r`$75^\circ$`, r`הזווית המשלימה ל־$90^\circ$.`), no(r`$165^\circ$`, r`$\sin165^\circ=\sin15^\circ$, אבל שאלנו על קוסינוס.`)), explain: r`$\sin15^\circ=\cos75^\circ$ ו־$\cos15^\circ=\sin75^\circ$. לכן $\theta=75^\circ$.` },
      done: r`$\sin\theta+i\cos\theta=\text{cis}(90^\circ-\theta)$.`,
    },
    {
      kind: 'match', title: 'ארבעה תיקונים', text: r`התאימו לכל ביטוי את הארגומנט שלו.`,
      pairs: [pair(r`$-\text{cis}\,10^\circ$`, r`$190^\circ$`, 'מינוס לפני הכול: חצי סיבוב.'), pair(r`$\cos10^\circ-i\sin10^\circ$`, r`$350^\circ$`, 'רק המדומה התהפך.'), pair(r`$\sin10^\circ+i\cos10^\circ$`, r`$80^\circ$`, r`משלימים ל־$90^\circ$.`), pair(r`$-\sin10^\circ+i\cos10^\circ$`, r`$100^\circ$`, r`הוציאו $i$ מחוץ לסוגריים: $i(\cos10^\circ+i\sin10^\circ)$.`)],
      help: { nudge: r`מצאו קודם את הרביע לפי הסימנים של שני החלקים.`, explain: r`$10+180$, $\ -10+360$, $\ 90-10$, $\ 90+10$.` },
      done: r`כשהנוסחה נשכחת, הסימנים של שני החלקים נותנים את הרביע, וזה מספיק כדי לבחור.`,
    },
    {
      kind: 'blanks', title: 'שני תיקונים ברצף', text: r`מביאים את $-4(\cos25^\circ-i\sin25^\circ)$ להצגה תקינה. קודם הסוגריים, ואז המינוס שלפניהם.`,
      lines: [r`הסוגריים: $\ \text{cis}([[1]])$`, r`המינוס שלפני מוסיף $[[2]]$`, r`$=4\,\text{cis}\,[[3]]$`],
      blanks: [
        tile(r`-25^\circ`, [r`205^\circ`, r`זה היה מתאים למינוס לפני שני האיברים.`], [r`65^\circ`, r`זה מתאים להחלפה בין סינוס לקוסינוס.`]),
        tile(r`180^\circ`, [r`90^\circ`, r`$90^\circ$ הוא כפל ב־$i$. כאן כופלים ב־$-1$.`]),
        tile(r`155^\circ`, [r`205^\circ`, r`$180^\circ-25^\circ$, לא $180^\circ+25^\circ$. הסוגריים נתנו זווית שלילית.`], [r`25^\circ`, r`שני המינוסים לא מבטלים זה את זה. הראשון פעל רק על המדומה.`]),
      ],
      help: { nudge: r`תקנו דבר אחד בכל פעם.`, explain: r`$\text{cis}(-25^\circ)$, ואז $-25^\circ+180^\circ=155^\circ$. לכן $4\,\text{cis}\,155^\circ$.` },
      done: r`בדיקה: ממשי שלילי ומדומה חיובי, רביע שני. $155^\circ$ מתאים.`,
    },
    {
      kind: 'find', title: 'תיקון לא מתאים', text: r`תלמידה חישבה את $(-2\,\text{cis}\,10^\circ)(3\,\text{cis}\,50^\circ)$:`,
      lines: [no('מתקנים קודם את הגורם הראשון, כי המודול שלו שלילי', 'תכנון נכון. חוקי הכפל דורשים הצגה תקינה.'), wrong(r`$-2\,\text{cis}\,10^\circ=2\,\text{cis}(-10^\circ)$`, r`המינוס לא עובר אל הזווית. הוא חצי סיבוב.`), no(r`המכפלה: $6\,\text{cis}\,40^\circ$`, r`$2\cdot3$ ו־$-10^\circ+50^\circ$. נכון לפי השורה הקודמת.`), no('המכפלה ברביע הראשון', r`$40^\circ$ אכן ברביע הראשון.`)],
      help: { nudge: r`באיזה רביע נמצא $-2\,\text{cis}\,10^\circ$? ובאיזה $2\,\text{cis}(-10^\circ)$?`, explain: r`$-2\,\text{cis}\,10^\circ=2\,\text{cis}\,190^\circ$, והמכפלה היא $6\,\text{cis}\,240^\circ$.` },
      done: r`התוצאה: $6\,\text{cis}\,240^\circ$. אפשר גם להשאיר את המינוס בחוץ: $-6\,\text{cis}\,60^\circ$, ולתקן פעם אחת בסוף.`,
    },
    {
      kind: 'input', title: 'שילוב', text: r`מהו הארגומנט של $-(\sin35^\circ+i\cos35^\circ)$, במעלות, בתחום $0^\circ\le\theta<360^\circ$?`,
      before: r`\theta=`, answer: { kind: 'number', value: 235, display: '235' },
      wrong: [miss(55, r`תיקנתם את ההחלפה. נשאר המינוס שלפני הסוגריים.`), miss(215, r`הוספתם $180^\circ$, אבל קודם צריך לתקן את ההחלפה בין סינוס לקוסינוס.`), miss(305, r`$-55^\circ$ מתאים למינוס רק ליד המדומה. כאן שני החלקים שליליים.`), miss(145, r`בדקו רביע: שני החלקים שליליים.`)],
      help: { nudge: r`שני תיקונים: קודם מה שבתוך הסוגריים.`, sub: sub(r`מהו הארגומנט של $\sin35^\circ+i\cos35^\circ$?`, ok(r`$55^\circ$`, r`$90^\circ-35^\circ$. עכשיו חצי סיבוב.`), no(r`$35^\circ$`, r`הקוסינוס צריך להיות בחלק הממשי. כאן הוא במדומה.`)), explain: r`$\text{cis}\,55^\circ$, ועם המינוס $55^\circ+180^\circ=235^\circ$.` },
      done: r`שני חלקים שליליים, רביע שלישי. $235^\circ$ מתאים.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`איך תזהו שביטוי אינו הצגה קוטבית תקינה, ומה עושים בכל אחד משלושת המקרים?`,
      points: [r`תקין: $r>0$, פלוס באמצע, $\cos$ בממשי`, r`מינוס לפני: ועוד $180^\circ$`, r`מינוס באמצע: $-\theta$`, r`החלפה: $90^\circ-\theta$`],
      model: r`בהצגה תקינה המודול חיובי, הקוסינוס בחלק הממשי, ויש פלוס באמצע עם אותה זווית. מינוס לפני הביטוי הוא חצי סיבוב. מינוס באמצע הוא הצמוד, ולכן הזווית מתהפכת. החלפה היא שיקוף ב־$y=x$, ולכן משלימים ל־$90^\circ$. לבדיקה מסתכלים על הסימנים ומוצאים רביע.`,
    },
  ],
  takeaways: [r`$-\text{cis}\,\theta=\text{cis}(\theta+180^\circ)$, $\ \cos\theta-i\sin\theta=\text{cis}(-\theta)$`, r`$\sin\theta+i\cos\theta=\text{cis}(90^\circ-\theta)$`],
});
