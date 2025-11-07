
import React, { useState } from 'react';
import { AppData, ClassSchedule, Student, AttendanceRecord, SubjectId } from '../../types';
import { SUBJECT_MAP } from '../../constants';
import Card from '../common/Card';

// Modal Component defined in the same file to keep it self-contained for this screen
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-full overflow-y-auto">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">&times;</button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};


interface ScheduleScreenProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

const ScheduleScreen: React.FC<ScheduleScreenProps> = ({ data, setData }) => {
  const { schedule, students } = data;
  const [selectedClass, setSelectedClass] = useState<ClassSchedule | null>(null);
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

  const handleMarkAttendance = (studentId: string, present: boolean) => {
    if (!selectedClass) return;

    const subjectId = selectedClass.subjectId;
    const newRecord: AttendanceRecord = { studentId, date: attendanceDate, present };

    setData(prevData => {
        const subjectAttendance = prevData.attendance[subjectId] || [];
        const existingRecordIndex = subjectAttendance.findIndex(r => r.studentId === studentId && r.date === attendanceDate);
        
        let updatedAttendance;
        if (existingRecordIndex > -1) {
            updatedAttendance = [...subjectAttendance];
            updatedAttendance[existingRecordIndex] = newRecord;
        } else {
            updatedAttendance = [...subjectAttendance, newRecord];
        }

        return {
            ...prevData,
            attendance: {
                ...prevData.attendance,
                [subjectId]: updatedAttendance
            }
        };
    });
  };
  
  const getStudentAttendance = (studentId: string, subjectId: SubjectId) => {
      return data.attendance[subjectId]?.find(r => r.studentId === studentId && r.date === attendanceDate);
  }

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Class Schedule & Attendance</h1>
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {daysOfWeek.map(day => (
            <div key={day} className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-bold text-center text-gray-700 mb-4">{day}</h3>
              <div className="space-y-3">
                {schedule.filter(s => s.day === day).map(item => {
                  const subject = SUBJECT_MAP[item.subjectId];
                  return (
                    <div
                      key={item.id}
                      className={`p-3 rounded-lg text-white shadow-sm cursor-pointer hover:scale-105 transition-transform ${subject.color}`}
                      onClick={() => setSelectedClass(item)}
                    >
                      <p className="font-semibold">{subject.name}</p>
                      <p className="text-sm">{item.time}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Card>
      
      {selectedClass && (
        <Modal 
            isOpen={!!selectedClass} 
            onClose={() => setSelectedClass(null)} 
            title={`Mark Attendance for ${SUBJECT_MAP[selectedClass.subjectId].name}`}
        >
            <div className="mb-4">
                <label htmlFor="attendanceDate" className="block text-sm font-medium text-gray-700">Date</label>
                <input 
                    type="date" 
                    id="attendanceDate" 
                    value={attendanceDate}
                    onChange={(e) => setAttendanceDate(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
            </div>
            <ul className="space-y-2">
                {students.map(student => {
                    const record = getStudentAttendance(student.id, selectedClass.subjectId);
                    return (
                        <li key={student.id} className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
                            <div className="flex items-center">
                                <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full mr-3" />
                                <p className="font-medium text-gray-800">{student.name}</p>
                            </div>
                            <div className="flex space-x-2">
                                <button 
                                    onClick={() => handleMarkAttendance(student.id, true)}
                                    className={`px-3 py-1 text-sm rounded-md ${record?.present ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-700'}`}
                                >
                                    Present
                                </button>
                                <button 
                                    onClick={() => handleMarkAttendance(student.id, false)}
                                    className={`px-3 py-1 text-sm rounded-md ${record?.present === false ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700'}`}
                                >
                                    Absent
                                </button>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </Modal>
      )}
    </div>
  );
};

export default ScheduleScreen;
