import { keyed } from './exam-catalog/base.ts';
import { mockExamSchema } from './exam-catalog/authored.ts';
import exams from './exam-catalog/mock-exams.json' with { type: 'json' };

export const MOCK_EXAMS = keyed(mockExamSchema.array().parse(exams), 'mock-exams');
export type MockExam = typeof MOCK_EXAMS[number];
export type ExamQuestion = MockExam['questions'][number];
export type ExamPart = ExamQuestion['parts'][number];
