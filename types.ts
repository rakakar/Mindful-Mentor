
export enum SubjectId {
  MATH = 'math',
  SCIENCE = 'science',
  CVMS = 'cvms',
}

export interface Subject {
  id: SubjectId;
  name: string;
  color: string; // Tailwind bg color class
  chartColor: string; // Hex color for charts
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
}

export interface ClassSchedule {
  id: string;
  subjectId: SubjectId;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  time: string;
}

export interface AttendanceRecord {
  studentId: string;
  date: string; // YYYY-MM-DD
  present: boolean;
  reason?: string;
}

export enum TopicStatus {
  NOT_STARTED = 'Not Started',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
}

export interface CourseTopic {
  id: string;
  subjectId: SubjectId;
  title: string;
  status: TopicStatus;
}

export interface Evaluation {
  id: string;
  studentId: string;
  subjectId: SubjectId;
  date: string; // YYYY-MM-DD
  type: 'Test' | 'Quiz' | 'Assignment' | 'Participation';
  score: number; // out of 100
  feedback: string;
}

export interface DocumentNote {
    id: string;
    subjectId: SubjectId;
    type: 'note' | 'document' | 'video';
    title: string;
    url?: string;
    content?: string; // for private notes
    isPrivate: boolean;
}

export interface AppData {
    students: Student[];
    subjects: Subject[];
    schedule: ClassSchedule[];
    attendance: Record<string, AttendanceRecord[]>; // Keyed by subjectId
    topics: CourseTopic[];
    evaluations: Evaluation[];
    documents: DocumentNote[];
    githubRepo: string | null;
}
