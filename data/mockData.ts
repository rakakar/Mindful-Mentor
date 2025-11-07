
import { AppData, Student, SubjectId, TopicStatus } from '../types';

const students: Student[] = [
    { id: 's1', name: 'Aarav Sharma', avatar: 'https://i.pravatar.cc/150?u=s1' },
    { id: 's2', name: 'Vivaan Patel', avatar: 'https://i.pravatar.cc/150?u=s2' },
    { id: 's3', name: 'Aditya Kumar', avatar: 'https://i.pravatar.cc/150?u=s3' },
    { id: 's4', name: 'Diya Gupta', avatar: 'https://i.pravatar.cc/150?u=s4' },
    { id: 's5', name: 'Ishaan Singh', avatar: 'https://i.pravatar.cc/150?u=s5' },
    { id: 's6', name: 'Ananya Reddy', avatar: 'https://i.pravatar.cc/150?u=s6' },
];


export const MOCK_DATA: AppData = {
    students,
    subjects: [
        // FIX: Added chartColor to each subject for use in charts.
        { id: SubjectId.MATH, name: 'Maths', color: 'bg-sky-500', chartColor: '#38bdf8' },
        { id: SubjectId.SCIENCE, name: 'Science', color: 'bg-emerald-500', chartColor: '#34d399' },
        { id: SubjectId.CVMS, name: 'CVMS', color: 'bg-amber-500', chartColor: '#f59e0b' },
    ],
    schedule: [
        { id: 'c1', subjectId: SubjectId.MATH, day: 'Monday', time: '09:00 AM' },
        { id: 'c2', subjectId: SubjectId.SCIENCE, day: 'Monday', time: '11:00 AM' },
        { id: 'c3', subjectId: SubjectId.CVMS, day: 'Tuesday', time: '10:00 AM' },
        { id: 'c4', subjectId: SubjectId.MATH, day: 'Wednesday', time: '09:00 AM' },
        { id: 'c5', subjectId: SubjectId.SCIENCE, day: 'Thursday', time: '02:00 PM' },
        { id: 'c6', subjectId: SubjectId.MATH, day: 'Friday', time: '11:00 AM' },
    ],
    attendance: {
        [SubjectId.MATH]: [
            { studentId: 's1', date: '2023-10-23', present: true },
            { studentId: 's2', date: '2023-10-23', present: true },
            { studentId: 's3', date: '2023-10-23', present: false, reason: 'Sick' },
            { studentId: 's4', date: '2023-10-23', present: true },
        ],
        [SubjectId.SCIENCE]: [
             { studentId: 's1', date: '2023-10-23', present: true },
             { studentId: 's2', date: '2023-10-23', present: true },
        ]
    },
    topics: [
        { id: 't1', subjectId: SubjectId.MATH, title: 'Algebra Basics', status: TopicStatus.COMPLETED },
        { id: 't2', subjectId: SubjectId.MATH, title: 'Geometry Fundamentals', status: TopicStatus.IN_PROGRESS },
        { id: 't3', subjectId: SubjectId.MATH, title: 'Calculus Introduction', status: TopicStatus.NOT_STARTED },
        { id: 't4', subjectId: SubjectId.SCIENCE, title: 'Photosynthesis', status: TopicStatus.COMPLETED },
        { id: 't5', subjectId: SubjectId.SCIENCE, title: 'The Solar System', status: TopicStatus.IN_PROGRESS },
        { id: 't-cvms-1', subjectId: SubjectId.CVMS, title: 'पाठ 1: समाधान', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-2', subjectId: SubjectId.CVMS, title: 'पाठ 2: समृद्धि', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-3', subjectId: SubjectId.CVMS, title: 'पाठ 3: अस्तित्व सहज व्यवस्था', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-4', subjectId: SubjectId.CVMS, title: 'पाठ 4: हमारी धरती एक व्यवस्था', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-5', subjectId: SubjectId.CVMS, title: 'पाठ 5: पदार्थ अवस्था', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-6', subjectId: SubjectId.CVMS, title: 'पाठ 6: प्राण अवस्था', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-7', subjectId: SubjectId.CVMS, title: 'पाठ 7: जीव अवस्था', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-8', subjectId: SubjectId.CVMS, title: 'पाठ 8: ज्ञान अवस्था', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-9', subjectId: SubjectId.CVMS, title: 'पाठ 9: मानव चेतना', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-10', subjectId: SubjectId.CVMS, title: 'पाठ 10: परिवार व्यवस्था', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-11', subjectId: SubjectId.CVMS, title: 'पाठ 11: मानव-संबंध', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-12', subjectId: SubjectId.CVMS, title: 'पाठ 12: मानव-मूल्य', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-13', subjectId: SubjectId.CVMS, title: 'पाठ 13: सामाजिक पूरकता', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-14', subjectId: SubjectId.CVMS, title: 'पाठ 14: उत्सव', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-15', subjectId: SubjectId.CVMS, title: 'पाठ 15: मानवीय संस्कृति', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-16', subjectId: SubjectId.CVMS, title: 'पाठ 16: मानव इतिहास', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-17', subjectId: SubjectId.CVMS, title: 'पाठ 17: मानवीय व्यवस्था', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-18', subjectId: SubjectId.CVMS, title: 'पाठ 18: दृष्टा, कर्ता, भोक्ता', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-19', subjectId: SubjectId.CVMS, title: 'पाठ 19: प्रतीक', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-20', subjectId: SubjectId.CVMS, title: 'पाठ 20: इकाईत्व', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-21', subjectId: SubjectId.CVMS, title: 'पाठ 21: शरीर-व्यवस्था', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-22', subjectId: SubjectId.CVMS, title: 'पाठ 22: आहार और औषधि', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-23', subjectId: SubjectId.CVMS, title: 'पाठ 23: मानवीय उत्पादन-कार्य', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-24', subjectId: SubjectId.CVMS, title: 'पाठ 24: मानवीय विनिमय-कोष', status: TopicStatus.NOT_STARTED },
        { id: 't-cvms-25', subjectId: SubjectId.CVMS, title: 'पाठ 25: न्याय-सुरक्षा', status: TopicStatus.NOT_STARTED },
    ],
    evaluations: [
        { id: 'e1', studentId: 's1', subjectId: SubjectId.MATH, date: '2023-10-20', type: 'Test', score: 85, feedback: 'Good understanding of concepts.' },
        { id: 'e2', studentId: 's2', subjectId: SubjectId.MATH, date: '2023-10-20', type: 'Test', score: 92, feedback: 'Excellent work!' },
        { id: 'e3', studentId: 's1', subjectId: SubjectId.SCIENCE, date: '2023-10-18', type: 'Quiz', score: 78, feedback: 'Needs to review chapter 2.' },
        { id: 'e4', studentId: 's1', subjectId: SubjectId.CVMS, date: '2023-10-21', type: 'Participation', score: 95, feedback: 'Very engaged in discussions.' },
    ],
    documents: [
        { id: 'd1', subjectId: SubjectId.MATH, type: 'document', title: 'Algebra Worksheet.pdf', url: '#', isPrivate: false },
        { id: 'd2', subjectId: SubjectId.SCIENCE, type: 'video', title: 'Photosynthesis Explained', url: '#', isPrivate: false },
        { id: 'd3', subjectId: SubjectId.CVMS, type: 'note', title: 'Meditation Guide', content: 'Focus on breathing exercises for the first 5 minutes.', isPrivate: false },
        { id: 'd4', subjectId: SubjectId.MATH, type: 'note', title: 'Reminder for next class', content: 'Prepare for a surprise quiz on Geometry.', isPrivate: true },
    ],
    githubRepo: null,
};
