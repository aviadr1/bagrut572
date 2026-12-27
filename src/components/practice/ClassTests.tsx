import { useEffect, useState } from 'react';
import { CHAPTERS, CLASS_SHEET, CLASS_TESTS, TEST_GROUPS, type ClassTest } from '../../data/class-tests/index';
import MathText from '../MathText';
import ExamRunner, { type Kind, type Links } from './ExamRunner';
import { clock, limit, loadScores, type Exam, type Rules } from './examState';
import './ClassTests.css';

const as = (e: Exam) => e as unknown as ClassTest;
export const CLASS_RULES: Rules = { key: 'bagrut572:class-exam', scoresKey: 'bagrut572:class-exam-scores', duration: (e) => as(e).minutes * 60_000, picks: (e) => as(e).choose ?? null };
export interface LessonTest { href: string; title: string; topic: string; topicTitle: string }
interface Props { links: Links; /** ids of the tests whose topics are all ready */ show: string[]; /** lesson tests by group */ lessons: Record<string, LessonTest[]> }

const HOURS: Record<number, string> = { 90: 'שעה וחצי', 180: '3 שעות' };
/** What a student should know before starting; also the head of the printed test. */
const rulesOf = (t: ClassTest) => `${HOURS[t.minutes]}. ${t.choose ? 'שמונה שאלות בשלושה פרקים. עונים על חמש, לפחות אחת מכל פרק, 20 נקודות לשאלה.' : 'ארבע שאלות, עונים על כולן, 25 נקודות לשאלה.'}`;

/** Tests at school for a grade: chosen from a list in the order of the year, together with the tests of the lessons before each. */
export default function ClassTests({ links, show, lessons }: Props) {
  const [kind] = useState((): Kind => {
    const exams = CLASS_TESTS.filter((t) => show.includes(t.id));
    return {
      exams: exams.map((t) => ({ ...t, title: `${groupOf(t.id).title}, ${t.title}` })), rules: CLASS_RULES, clockOff: true, partLinks: true, listFirst: true,
      words: {
        the: 'המבחן', to: 'למבחן', done: 'סיום וחזרה לרשימת המבחנים', list: 'חזרה לרשימת המבחנים', loading: '', chapters: CHAPTERS,
        partial: 'במבחן מקבלים נקודות גם על הדרך, לכן בסעיף שגוי אפשר לתת לעצמכם ניקוד חלקי.',
        paper: (e) => ({ title: e.title, rules: <>מתמטיקה, כיתה י׳, 4 יחידות. {rulesOf(as(e))} מותר להשתמש במחשבון ובדף הנוסחאות ל־4 יחידות. כתבו דרך מלאה ונימוקים. המבנה של המבחן הוא של אתר ללמוד, לא של משרד החינוך.</> }),
      },
      Picker: (props) => <List {...props} exams={exams} lessons={lessons} />,
    };
  });
  return <ExamRunner kind={kind} links={links} />;
}
const groupOf = (id: string) => TEST_GROUPS.find((g) => g.tests.some((t) => t.id === id))!;

function List({ start, view, print, exams, lessons }: Parameters<Kind['Picker']>[0] & { exams: ClassTest[]; lessons: Props['lessons'] }) {
  const [extra, setExtra] = useState(false), [noClock, setNoClock] = useState(false);
  const [scores, setScores] = useState<Record<string, number>>({}); // read after the first drawing: the server knows no scores
  const [live, setLive] = useState(false); // the list is on the page before its script: a button that does nothing yet is disabled
  useEffect(() => { setScores(loadScores(CLASS_RULES)); setLive(true); }, []);
  return (
    <section aria-label="בחירת מבחן" className="ct">
      <div className="ct-options">
        <label className="exam-extra"><input type="checkbox" checked={noClock} onChange={(e) => setNoClock(e.target.checked)} /> בלי שעון</label>
        <label className="exam-extra"><input type="checkbox" checked={extra} disabled={noClock} onChange={(e) => setExtra(e.target.checked)} /> תוספת זמן של 25%</label>
      </div>
      {TEST_GROUPS.map((g) => {
        const tests = g.tests.filter((t) => exams.includes(t)), before = lessons[g.id] ?? [];
        if (!tests.length && !before.length) return null;
        return (
          <section key={g.id} id={g.id} className="ct-group">
            <h2>{g.title}</h2>
            <p className="muted">{g.about}</p>
            {tests.length > 0 && <>
              <p>{rulesOf(tests[0]!)}{extra && !noClock && ` עם תוספת הזמן: ${clock(limit({ extra }, tests[0]!.minutes * 60_000)).slice(0, 4)}.`}</p>
              <ul className="ct-tests">{tests.map((t) => {
                const name = `${g.title}, ${t.title}`;
                return (
                  <li key={t.id}>
                    <h3>{t.title}</h3>
                    <p>{t.blurb}</p>
                    {scores[t.id] !== undefined && <p className="muted">הציון האחרון: <strong className="num">{scores[t.id]}</strong></p>}
                    <div className="ex-actions">
                      <button type="button" className="btn btn-primary" disabled={!live} onClick={() => start(t.id, extra, noClock)} aria-label={`התחלת ${name}`}>התחלה</button>
                      <button type="button" className="btn" disabled={!live} onClick={() => view(t.id)} aria-label={`צפייה בפתרונות של ${name}`}>פתרונות</button>
                      <button type="button" className="btn" disabled={!live} onClick={() => print({ ...t, title: name })} aria-label={`הדפסת ${name}`}>הדפסה</button>
                    </div>
                  </li>
                );
              })}</ul>
            </>}
            {before.length > 0 && <>
              <h3>{tests.length ? 'לפני המבחן: מבחן קצר על כל שיעור' : 'מבחן קצר על כל שיעור'}</h3>
              <ul className="ct-lessons">{before.map((l) => <li key={l.href} data-topic={l.topic}><a href={l.href}><MathText text={l.title} /> <span className="muted">{l.topicTitle}</span></a></li>)}</ul>
            </>}
          </section>
        );
      })}
      <p className="muted">דף הנוסחאות שמותר במבחן: <a href={CLASS_SHEET} target="_blank" rel="noopener">דף הנוסחאות ל־4 יחידות (PDF)</a></p>
    </section>
  );
}
