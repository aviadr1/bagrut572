import { describe, expect, it } from 'vitest';
import { ALL_LESSONS } from '../src/data/curriculum';
import { lessonIdOf } from '../src/lib/units';
import { MOCK_EXAMS } from '../src/data/mock-exams';
import { DURATION, MAX_GAP, addTime, autoGrade, clock, limit, newExam, partKey, restore, score, toReview, whyNot, type ExamState } from '../src/components/practice/examState';

const exam = MOCK_EXAMS[0];
const solve = (s: ExamState): ExamState => ({
  ...s,
  answers: Object.fromEntries(exam.questions.flatMap((q) => q.parts.map((p, i) => {
    const a = p.answer;
    return [partKey(q, i), a.kind === 'number' ? String(a.value) : a.kind === 'complex' ? `${a.re}+(${a.im})i` : a.kind === 'choice' ? String(a.correct) : ''];
  }))),
  self: Object.fromEntries(exam.questions.flatMap((q) => q.parts.flatMap((p, i) => (p.answer.kind === 'open' ? [[partKey(q, i), 1]] : [])))),
});

describe('choice of questions', () => {
  it('allows three questions with both chapters', () => expect(whyNot(exam.questions, [1, 2], 4)).toBeNull());
  it('refuses three questions from chapter א', () => expect(whyNot(exam.questions, [1, 2], 3)).toMatch(/פרק ב/));
  it('allows both questions of chapter ב and one of א', () => expect(whyNot(exam.questions, [4, 5], 1)).toBeNull());
  it('refuses a fourth question', () => expect(whyNot(exam.questions, [1, 2, 4], 5)).toBeTruthy());
});

describe('clock', () => {
  it('is 2.5 hours, plus 25% on request', () => { expect(clock(limit({ extra: false }))).toBe('2:30:00'); expect(limit({ extra: true })).toBe(DURATION * 1.25); });
  it('ignores a long sleep and a clock that went back', () => { expect(addTime(0, 5 * 3_600_000)).toBe(MAX_GAP); expect(addTime(10, -50)).toBe(10); });
});

describe('grading', () => {
  it.each(MOCK_EXAMS.map((e) => [e.id, e] as const))('%s: any legal choice, fully solved, gives 100', (_, e) => {
    for (const picked of [[1, 2, 4], [1, 4, 5], [2, 3, 5]]) {
      const s: ExamState = { ...newExam(e.id, false), picked };
      for (const q of e.questions) q.parts.forEach((p, i) => { s.self[partKey(q, i)] = 1; });
      expect(score(e, s)).toMatchObject({ total: 100, ungraded: 0 });
    }
  });
  it('accepts the stored answers of the first exam automatically', () => {
    const s = solve(newExam(exam.id, false));
    for (const q of exam.questions) q.parts.forEach((p, i) => expect(autoGrade(p, s.answers[partKey(q, i)]), `${q.id} ${i}`).toBe(p.answer.kind === 'open' ? 'open' : 'correct'));
  });
  it('empty exam gives 0, counts open parts as ungraded and lists what to review', () => {
    const s = { ...newExam(exam.id, false), picked: [1, 2, 4] };
    const open = exam.questions.filter((q) => s.picked.includes(q.number)).flatMap((q) => q.parts).filter((p) => p.answer.kind === 'open').length;
    expect(score(exam, s)).toMatchObject({ total: 0, ungraded: open });
    expect(toReview(exam, s).length).toBeGreaterThan(0);
  });
  it('questions that were not chosen do not count', () => expect(score(exam, { ...solve(newExam(exam.id, false)), picked: [1] }).total).toBe(33));
  it('unreadable input is wrong, not a crash', () => {
    const p = exam.questions.flatMap((q) => q.parts).find((x) => x.answer.kind === 'number')!;
    expect(autoGrade(p, '))((')).toBe('wrong');
    expect(autoGrade(p, '  ')).toBe('empty');
  });
});

describe('storage', () => {
  it('round trip', () => { const s = { ...solve(newExam(exam.id, true)), picked: [1, 2, 4], elapsed: 1234, current: 4 }; expect(restore(JSON.stringify(s), MOCK_EXAMS)).toEqual(s); });
  it.each([null, '', '{', '[]', '{"v":2}', '{"v":1,"examId":"nope","elapsed":0}'])('rejects %s', (x) => expect(restore(x, MOCK_EXAMS)).toBeNull());
  it('repairs damaged fields', () => {
    const s = restore(JSON.stringify({ v: 1, examId: exam.id, elapsed: 5, picked: [1, 1, 2, 3, 9], current: 77, answers: { '1-0': 5, x: 'a', '2-1': 'ok' }, self: { '1-0': 7 } }), MOCK_EXAMS)!;
    expect(s.picked).toEqual([1, 2]); expect(s.current).toBe(1); expect(s.answers).toEqual({ '2-1': 'ok' }); expect(s.self).toEqual({});
  });
});

it('every review target belongs to a lesson of the curriculum', () => {
  for (const e of MOCK_EXAMS) for (const q of e.questions) for (const p of q.parts) expect(ALL_LESSONS).toContain(lessonIdOf(p.review ?? q.unit ?? q.lesson));
});
