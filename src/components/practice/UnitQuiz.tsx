import type { Exercise } from '../../data/types';
import ExerciseCard from './ExerciseCard';
/** Stub: programmer 2 replaces this with a real scored quiz. */
export default function UnitQuiz({ exercises }: { unitId: string; exercises: Exercise[] }) {
  return <div>{exercises.map((e) => <ExerciseCard key={e.id} exercise={e} />)}</div>;
}
