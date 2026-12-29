import { useEffect, useState } from 'react';
import { G9_TESTS, type G9Test } from '../../data/g9-tests/index';
import type { Resource } from '../../data/types';
import MathText from '../MathText';
import ExamRunner, { type Kind, type Links } from './ExamRunner';
import { clock, limit, loadScores, type Exam, type Rules } from './examState';
import type { LessonTest } from './ClassTests';
import './ClassTests.css';

const as = (e: Exam) => e as unknown as G9Test;
export const G9_RULES: Rules = {
  key: 'bagrut572:g9-exam',
  scoresKey: 'bagrut572:g9-exam-scores',
  duration: (e) => as(e).minutes * 60_000,
  picks: (e) => as(e).choose ?? null,
};

export interface G9LessonBlock {
  name: string;
  lessons: LessonTest[];
}

interface Props {
  links: Links;
  lessons: G9LessonBlock[];
  resources: Resource[];
}

const rulesOf = (t: G9Test) => `שעה וחצי (${t.minutes} דקות). ארבע שאלות, עונים על כולן, 25 נקודות לשאלה.`;

export default function G9Tests({ links, lessons, resources }: Props) {
  const [kind] = useState((): Kind => ({
    exams: G9_TESTS as unknown as Exam[],
    rules: G9_RULES,
    clockOff: true,
    partLinks: true,
    listFirst: true,
    words: {
      the: 'המבחן',
      to: 'למבחן',
      done: 'סיום וחזרה לרשימת דפי העבודה והמבחנים',
      list: 'חזרה לרשימת דפי העבודה והמבחנים',
      loading: '',
      chapters: {},
      partial: 'במבחן מקבלים נקודות גם על הדרך והנימוקים, לכן בסעיף שגוי אפשר לתת לעצמכם ניקוד חלקי.',
      paper: (e) => ({
        title: e.title,
        rules: (
          <>
            מתמטיקה, כיתה ט׳, הקבצה א׳. {rulesOf(as(e))} כתבו דרך מלאה, שלבי חישוב ונימוקים (טענה ונימוק בגאומטריה).
          </>
        ),
      }),
    },
    Picker: (props) => <List {...props} exams={G9_TESTS} lessons={lessons} resources={resources} />,
  }));
  return <ExamRunner kind={kind} links={links} />;
}

function List({
  start,
  view,
  print,
  exams,
  lessons,
  resources,
}: Parameters<Kind['Picker']>[0] & { exams: G9Test[]; lessons: G9LessonBlock[]; resources: Resource[] }) {
  const [extra, setExtra] = useState(false);
  const [noClock, setNoClock] = useState(false);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [live, setLive] = useState(false);

  useEffect(() => {
    setScores(loadScores(G9_RULES));
    setLive(true);
  }, []);

  return (
    <section aria-label="דפי עבודה ומבחנים לכיתה ט׳" className="ct">
      <div className="ct-options">
        <label className="exam-extra">
          <input type="checkbox" checked={noClock} onChange={(e) => setNoClock(e.target.checked)} /> בלי שעון
        </label>
        <label className="exam-extra">
          <input type="checkbox" checked={extra} disabled={noClock} onChange={(e) => setExtra(e.target.checked)} /> תוספת זמן של 25%
        </label>
      </div>

      <section className="ct-group">
        <h2>דפי עבודה ומבחנים מלאים להדפסה ולתרגול</h2>
        <p className="muted">
          כל דף כולל 4 שאלות מלאות עם שרטוט, דרך ופתרון מפורט. {rulesOf(exams[0]!)}
          {extra && !noClock && ` עם תוספת הזמן: ${clock(limit({ extra }, exams[0]!.minutes * 60_000)).slice(0, 4)}.`}
        </p>
        <ul className="ct-tests">
          {exams.map((t) => (
            <li key={t.id}>
              <h3>{t.title}</h3>
              <p>{t.blurb}</p>
              {scores[t.id] !== undefined && (
                <p className="muted">
                  הציון האחרון: <strong className="num">{scores[t.id]}</strong>
                </p>
              )}
              <div className="ex-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!live}
                  onClick={() => start(t.id, extra, noClock)}
                  aria-label={`התחלת ${t.title}`}
                >
                  התחלה
                </button>
                <button
                  type="button"
                  className="btn"
                  disabled={!live}
                  onClick={() => view(t.id)}
                  aria-label={`צפייה בפתרונות של ${t.title}`}
                >
                  פתרונות
                </button>
                <button
                  type="button"
                  className="btn"
                  disabled={!live}
                  onClick={() => print(t as unknown as Exam)}
                  aria-label={`הדפסת ${t.title}`}
                >
                  הדפסה
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {lessons.length > 0 && (
        <section className="ct-group">
          <h2>מבחן קצר על כל שיעור</h2>
          {lessons.map((g) => (
            <div key={g.name}>
              <h3>{g.name}</h3>
              <ul className="ct-lessons">
                {g.lessons.map((l) => (
                  <li key={l.href} data-topic={l.topic}>
                    <a href={l.href}>
                      <MathText text={l.title} /> <span className="muted">{l.topicTitle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {resources.length > 0 && (
        <section className="ct-group" aria-label="מאגרים חיצוניים עם פתרונות">
          <h2>דפי עבודה ומאגרים נוספים עם פתרונות</h2>
          <ul className="ct-tests">
            {resources.map((s) => (
              <li key={s.url}>
                <h3>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.source} · {s.title}
                  </a>
                </h3>
                {s.note && <p className="muted">{s.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}
