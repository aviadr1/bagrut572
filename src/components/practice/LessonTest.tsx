import type { Exercise } from '../../data/types';
import { PASS_MARK } from '../../lib/progress';
import { byUnit, drawTest, percent } from '../../lib/quiz';
import QuizRunner from './QuizRunner';

interface Props {
  lessonId: string;
  title: string;
  /** All items of the lesson with use: 'quiz', from all its units. */
  exercises: Exercise[];
  /** Unit id to title, for the breakdown. Without it units are called by their number. */
  unitTitles?: Record<string, string>;
}

/** The lesson test: about 8 questions from all units, another draw at every start, with a breakdown per unit. */
export default function LessonTest({ lessonId, title, exercises, unitTitles = {} }: Props) {
  if (exercises.length === 0) return null;
  const name = (unit: string) => unitTitles[unit] ?? `חלק ${Number(unit.split('/')[2]?.match(/^\d+/)?.[0] ?? 1)}`;
  return (
    <QuizRunner
      scoreId={lessonId}
      questions={() => drawTest(exercises)}
      intro={<p>{Math.min(8, exercises.length)} שאלות מכל חלקי השיעור „{title}”, מהקל לקשה, בלי רמזים. בכל פעם נבחרות שאלות אחרות. ציון עובר הוא {PASS_MARK}.</p>}
      summary={(outcomes) => {
        const units = byUnit(outcomes.map((o) => o.exercise), outcomes.map((o) => o.correct));
        const weak = units.filter((u) => percent(u.right, u.total) < PASS_MARK);
        return <>
          <table className="quiz-units">
            <thead><tr><th scope="col">חלק</th><th scope="col">נכון</th></tr></thead>
            <tbody>{units.map((u) => <tr key={u.unit}><td>{name(u.unit)}</td><td className="num">{u.right} מתוך {u.total}</td></tr>)}</tbody>
          </table>
          {weak.length > 0 && <>
            <p>כדאי לחזור על:</p>
            <ul>{weak.map((u) => <li key={u.unit}><a href={`/lessons/${u.unit}/`}>{name(u.unit)}</a></li>)}</ul>
          </>}
        </>;
      }}
    />
  );
}
