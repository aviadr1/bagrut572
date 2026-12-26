import type { Exercise } from '../../data/types';
import QuizRunner from './QuizRunner';

/** The short test at the end of a unit page. */
export default function UnitQuiz({ unitId, exercises }: { unitId: string; exercises: Exercise[] }) {
  return (
    <QuizRunner
      scoreId={unitId}
      questions={() => [...exercises].sort((a, b) => a.level - b.level)}
      intro={<p>{exercises.length} שאלות קצרות בלי רמזים. הציון והפתרונות מופיעים בסוף, וציון עובר הוא 80.</p>}
      summary={(outcomes, passed) => {
        const missed = outcomes.filter((o) => !o.correct);
        if (!missed.length) return null;
        return <>
          <p>{passed ? 'שווה לעבור על מה שהתפספס:' : 'לפני מבחן חוזר, חזרו על הנושאים האלה:'}</p>
          <ul>{missed.map((o) => <li key={o.exercise.id}>{o.exercise.title}</li>)}</ul>
          {!passed && <p>קראו שוב את <a href="#read">הדוגמאות בחלק הזה</a>, ופתרו <a href="#practice">עוד תרגיל אחד או שניים</a>.</p>}
        </>;
      }}
    />
  );
}
