import { useMemo, useState } from 'react';
import { EXAM_INFO } from '../../data/exam-info';
import { MOCK_EXAMS } from '../../data/mock-exams';
import { useCourse } from '../../lib/use-course';
import ExamRunner, { type Kind, type Links } from './ExamRunner';
import { RULES, EXTRA, clock, limit, loadScores } from './examState';

/** The mock exams are those of course 572. In another course nothing runs, so the clock of an open exam stops too. */
export default function ExamSimulator({ links }: { links: Links }) { return useCourse().id === '572' ? <ExamRunner kind={KIND} links={links} /> : null; }

/** How many exams the page lists before the rest are asked for. */
const FIRST = 3;
function Picker({ start, view, print }: Parameters<Kind['Picker']>[0]) {
  const [extra, setExtra] = useState(false);
  const scores = useMemo(() => loadScores(), []);
  const [all, setAll] = useState(false);
  const list = all ? MOCK_EXAMS : MOCK_EXAMS.slice(0, FIRST);
  return (
    <section aria-label="בחירת מתכונת">
      <label className="exam-extra"><input type="checkbox" checked={extra} onChange={(e) => setExtra(e.target.checked)} /> תוספת זמן של {Math.round((EXTRA - 1) * 100)}% ({clock(limit({ extra: true })).slice(0, 4)} שעות במקום {clock(limit({ extra: false })).slice(0, 4)})</label>
      <ul className="exam-list">
        {list.map((e) => (
          <li key={e.id}>
            <h2>{e.title}</h2>
            <p>{e.blurb}</p>
            {scores[e.id] !== undefined && <p className="muted">הציון האחרון: <strong className="num">{scores[e.id]}</strong></p>}
            <div className="ex-actions">
              <button type="button" className="btn btn-primary" onClick={() => start(e.id, extra)} aria-label={`התחלת ${e.title}`}>התחלה</button>
              <button type="button" className="btn" onClick={() => view(e.id)} aria-label={`צפייה בפתרונות של ${e.title}`}>צפייה בפתרונות</button>
              <button type="button" className="btn" onClick={() => print(e)} aria-label={`הדפסת ${e.title}`}>הדפסה</button>
            </div>
          </li>
        ))}
      </ul>
      {!all && <button type="button" className="btn" onClick={() => setAll(true)}>עוד {MOCK_EXAMS.length - FIRST} מתכונות</button>}
    </section>
  );
}

const KIND: Kind = {
  exams: MOCK_EXAMS, rules: RULES, Picker,
  words: {
    the: 'הבחינה', to: 'לבחינה', done: 'סיום וחזרה לרשימת הבחינות', list: 'חזרה לרשימת המתכונות', loading: 'טוען את הבחינות...',
    partial: 'בבגרות מקבלים נקודות גם על הדרך, לכן בסעיף שגוי אפשר לתת לעצמכם ניקוד חלקי.',
    paper: (e) => ({ title: `${e.title}, שאלון 572`, rules: <>משך הבחינה: {EXAM_INFO.duration.value}. {EXAM_INFO.structure.value} חומר עזר: {EXAM_INFO.aids.value} זו בחינת תרגול, לא שאלון של משרד החינוך.</> }),
  },
};
