
import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../App';
import { UserRole, type AttendanceRecord, type Student, type Parent, type Teacher } from '../types';
import { api } from '../services/mockApi';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const StudentParentView: React.FC<{ studentId: string }> = ({ studentId }) => {
    const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAttendance = async () => {
            setLoading(true);
            const data = await api.getAttendance(studentId);
            setAttendance(data);
            setLoading(false);
        };
        if (studentId) {
            fetchAttendance();
        }
    }, [studentId]);

    const attendanceSummary = useMemo(() => {
        if (attendance.length === 0) return [];
        const summary = { Present: 0, Absent: 0, Late: 0 };
        attendance.forEach(record => {
            summary[record.status]++;
        });
        return Object.entries(summary).map(([name, value]) => ({ name, value }));
    }, [attendance]);

    const COLORS = { Present: '#10b981', Absent: '#ef4444', Late: '#f59e0b' };

    if (loading) {
        return <div className="text-center p-8">Loading attendance data...</div>;
    }

    return (
         <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Attendance Report</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Summary</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={attendanceSummary}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                                {attendanceSummary.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Detailed Log</h3>
                    <div className="max-h-80 overflow-y-auto">
                        <ul className="space-y-2">
                            {attendance.map((record) => (
                                <li key={record.date} className="flex justify-between p-3 bg-gray-50 rounded-lg">
                                    <span className="text-gray-700">{new Date(record.date).toLocaleDateString()}</span>
                                    <span className={`font-semibold px-2 py-1 text-xs rounded-full ${
                                        record.status === 'Present' ? 'bg-green-100 text-green-800' :
                                        record.status === 'Absent' ? 'bg-red-100 text-red-800' :
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>{record.status}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

const TeacherView: React.FC = () => {
    const { user } = useAuth();
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedClass, setSelectedClass] = useState<string>('');
    const [attendance, setAttendance] = useState<Record<string, 'Present' | 'Absent' | 'Late'>>({});
    const [message, setMessage] = useState('');

    useEffect(() => {
        const teacher = user as Teacher;
        if (teacher.classIds && teacher.classIds.length > 0) {
            setSelectedClass(teacher.classIds[0]);
        }
    }, [user]);

    useEffect(() => {
        if (selectedClass) {
            setLoading(true);
            api.getStudentsByClass(selectedClass).then(data => {
                setStudents(data);
                const initialAttendance = data.reduce((acc, student) => ({ ...acc, [student.id]: 'Present' }), {});
                setAttendance(initialAttendance);
                setLoading(false);
            });
        }
    }, [selectedClass]);
    
    const handleStatusChange = (studentId: string, status: 'Present' | 'Absent' | 'Late') => {
        setAttendance(prev => ({...prev, [studentId]: status}));
    };

    const handleSubmit = async () => {
        const records = Object.entries(attendance).map(([studentId, status]) => ({studentId, status}));
        const res = await api.submitAttendance(selectedClass, records);
        setMessage(res.message);
        setTimeout(() => setMessage(''), 3000);
    };

    if (loading) {
        return <div className="text-center p-8">Loading class data...</div>;
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Take Attendance</h2>
            {/* Class selector can be added here if teacher has multiple classes */}
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Class: {selectedClass}</h3>
             <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3">Student Name</th>
                    <th className="p-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id} className="border-b">
                      <td className="p-3 font-medium text-gray-800">{student.name}</td>
                      <td className="p-3">
                         <div className="flex justify-center space-x-2">
                            {['Present', 'Late', 'Absent'].map(status => (
                                <button key={status} onClick={() => handleStatusChange(student.id, status as 'Present'|'Absent'|'Late')} className={`px-3 py-1 text-sm rounded-full transition-colors ${attendance[student.id] === status ? 'text-white shadow-md ' + (status === 'Present' ? 'bg-green-500' : status === 'Late' ? 'bg-yellow-500' : 'bg-red-500') : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                                    {status}
                                </button>
                            ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex justify-end items-center">
                {message && <p className="text-green-600 mr-4">{message}</p>}
                <button onClick={handleSubmit} className="bg-brand-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-brand-600 transition-colors shadow">
                    Submit Attendance
                </button>
            </div>
        </div>
    );
};


const Attendance: React.FC = () => {
    const { user } = useAuth();
    const [studentId, setStudentId] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const determineStudentId = async () => {
            if (!user) return;
            setIsLoading(true);
            if (user.role === UserRole.Student) {
                setStudentId((user as Student).id);
            } else if (user.role === UserRole.Parent) {
                const student = await api.getStudentForParent((user as Parent).id);
                if (student) {
                    setStudentId(student.id);
                }
            }
            setIsLoading(false);
        };
        determineStudentId();
    }, [user]);

    if(isLoading) {
        return <div className="text-center p-8">Loading...</div>
    }

    switch (user?.role) {
        case UserRole.Student:
        case UserRole.Parent:
            return <StudentParentView studentId={studentId} />;
        case UserRole.Teacher:
            return <TeacherView />;
        default:
            return (
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Attendance Management</h2>
                    <p className="text-gray-600">Attendance features for your role are not yet implemented.</p>
                </div>
            );
    }
};

export default Attendance;
