
import React from 'react';
// FIX: Import AttendanceRecord to use as a type annotation.
import { AppData, AttendanceRecord } from '../../types';
import { SUBJECT_MAP } from '../../constants';
import Card from '../common/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface DashboardScreenProps {
  data: AppData;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ data }) => {
    const { subjects, schedule, attendance, students } = data;

    const upcomingClasses = schedule.slice(0, 3);
    
    // FIX: Replaced .reduce() with .flat() for a more concise and readable way to flatten the array, which also resolves the TypeScript type inference error.
    const totalAttendance: AttendanceRecord[] = Object.values(attendance).flat();
    const presentCount = totalAttendance.filter(a => a.present).length;
    const absentCount = totalAttendance.length - presentCount;
    const attendanceData = [
        { name: 'Present', value: presentCount, color: '#10b981' },
        { name: 'Absent', value: absentCount, color: '#ef4444' },
    ];

    const totalStudents = students.length;

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <Card className="bg-gradient-to-br from-sky-500 to-sky-600 text-white">
                    <h3 className="text-lg font-semibold">Total Students</h3>
                    <p className="text-4xl font-bold">{totalStudents}</p>
                </Card>
                <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
                    <h3 className="text-lg font-semibold">Subjects Taught</h3>
                    <p className="text-4xl font-bold">{subjects.length}</p>
                </Card>
                <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white">
                    <h3 className="text-lg font-semibold">Classes this Week</h3>
                    <p className="text-4xl font-bold">{schedule.length}</p>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card title="Upcoming Classes">
                        <ul className="space-y-4">
                            {upcomingClasses.map((item) => {
                                const subject = SUBJECT_MAP[item.subjectId];
                                return (
                                    <li key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex items-center">
                                            <div className={`w-3 h-3 rounded-full ${subject.color} mr-4`}></div>
                                            <div>
                                                <p className="font-semibold text-gray-800">{subject.name}</p>
                                                <p className="text-sm text-gray-500">{item.day}</p>
                                            </div>
                                        </div>
                                        <p className="font-medium text-gray-700">{item.time}</p>
                                    </li>
                                );
                            })}
                        </ul>
                    </Card>
                </div>
                <div>
                    <Card title="Overall Attendance">
                        <div style={{ width: '100%', height: 250 }}>
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie data={attendanceData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                        {attendanceData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default DashboardScreen;