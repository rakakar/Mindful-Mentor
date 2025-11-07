
import React, { useState, useMemo } from 'react';
import { AppData, Student } from '../../types';
import Card from '../common/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SUBJECT_MAP } from '../../constants';

interface EvaluationScreenProps {
  data: AppData;
}

const EvaluationScreen: React.FC<EvaluationScreenProps> = ({ data }) => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(data.students[0] || null);
  
  const studentEvaluations = useMemo(() => {
    if (!selectedStudent) return [];
    return data.evaluations.filter(e => e.studentId === selectedStudent.id);
  }, [selectedStudent, data.evaluations]);

  // FIX: Refactored to use the new `chartColor` property from the subject data, removing brittle string manipulation and a redundant map function.
  const chartData = useMemo(() => {
    return data.subjects.map(subject => {
        const subjectEvals = studentEvaluations.filter(e => e.subjectId === subject.id);
        const avgScore = subjectEvals.length > 0
            ? subjectEvals.reduce((sum, e) => sum + e.score, 0) / subjectEvals.length
            : 0;
        return {
            name: subject.name,
            score: parseFloat(avgScore.toFixed(1)),
            fill: subject.chartColor
        };
    });
  }, [studentEvaluations, data.subjects]);

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Student Evaluation</h1>

      <div className="mb-6">
        <label htmlFor="student-select" className="block text-sm font-medium text-gray-700 mb-2">Select Student</label>
        <select
          id="student-select"
          className="w-full max-w-xs p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          value={selectedStudent?.id || ''}
          onChange={(e) => setSelectedStudent(data.students.find(s => s.id === e.target.value) || null)}
        >
          {data.students.map(student => (
            <option key={student.id} value={student.id}>{student.name}</option>
          ))}
        </select>
      </div>

      {selectedStudent ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Performance Overview">
             <div className="flex items-center mb-6">
                <img src={selectedStudent.avatar} alt={selectedStudent.name} className="w-20 h-20 rounded-full mr-4"/>
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedStudent.name}</h2>
                    <p className="text-gray-500">Performance Summary</p>
                </div>
            </div>
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="score" name="Average Score" unit="%" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
          </Card>
          <Card title="Recent Evaluations">
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {studentEvaluations.length > 0 ? studentEvaluations.map(evaluation => {
                const subject = SUBJECT_MAP[evaluation.subjectId];
                return (
                  <div key={evaluation.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center">
                        <div>
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full text-white ${subject.color}`}>{subject.name}</span>
                            <p className="font-semibold text-gray-800 mt-1">{evaluation.type}</p>
                        </div>
                        <p className="text-xl font-bold text-gray-700">{evaluation.score}%</p>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{evaluation.feedback}</p>
                    <p className="text-xs text-gray-400 text-right mt-1">{evaluation.date}</p>
                  </div>
                )
              }) : (
                <p className="text-gray-500 text-center py-8">No evaluations found for this student.</p>
              )}
            </div>
          </Card>
        </div>
      ) : (
        <Card>
            <p className="text-center text-gray-500 py-10">Please select a student to view their evaluations.</p>
        </Card>
      )}
    </div>
  );
};

export default EvaluationScreen;