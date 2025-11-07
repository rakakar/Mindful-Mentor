
import { Subject, SubjectId } from './types';

// FIX: Added chartColor to each subject for use in charts.
export const SUBJECTS: Subject[] = [
  { id: SubjectId.MATH, name: 'Maths', color: 'bg-sky-500', chartColor: '#38bdf8' },
  { id: SubjectId.SCIENCE, name: 'Science', color: 'bg-emerald-500', chartColor: '#34d399' },
  { id: SubjectId.CVMS, name: 'CVMS', color: 'bg-amber-500', chartColor: '#f59e0b' },
];

export const SUBJECT_MAP: Record<SubjectId, Subject> = SUBJECTS.reduce((acc, subject) => {
    acc[subject.id] = subject;
    return acc;
}, {} as Record<SubjectId, Subject>);

export type Screen = 'dashboard' | 'schedule' | 'progress' | 'evaluation' | 'documents' | 'github';
