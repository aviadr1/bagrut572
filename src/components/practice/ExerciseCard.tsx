import type { Exercise } from '../../data/types';
import MathText from '../MathText';
export default function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return <article className="card"><h3>{exercise.title}</h3>{exercise.stem && <MathText text={exercise.stem} />}
    {exercise.parts.map((p, i) => <div key={i}><MathText text={p.prompt} /></div>)}</article>;
}
